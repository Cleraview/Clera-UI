import { splitEmoji } from '../../../../.changeset/change-types.mjs'
import { handlesIn } from './contributors.mjs'

const SECTION_TYPES = {
  'major changes': 'breaking',
  'minor changes': 'feature',
  'patch changes': 'fix',
}

const GITHUB_PREFIX =
  /^(?:\[#(\d+)\]\([^)]*\)\s*)?(?:\[`([0-9a-f]{7,40})`\]\([^)]*\)\s*)?(?:(?:Thanks\s+)?((?:\[@[^\]]+\]\([^)]*\)(?:,\s*|\s+and\s+)?)+)!?\s*)?-\s+/
const PLAIN_PREFIX = /^([0-9a-f]{7,40}):\s+/
const TRAILING_REFS =
  /(?:\s+(?:\[#\d+\]\([^)]*\)|#\d+|\[`[0-9a-f]{7,40}`\]\([^)]*\)|`[0-9a-f]{7,40}`|\[@[^\]]+\]\([^)]*\)))+\s*$/
const DEPENDENCIES = /^Updated dependencies/
const DATE_LINE = /^`(\d{4}-\d{2}-\d{2})`$/

const readTrailingRefs = line => {
  const match = line.match(TRAILING_REFS)
  if (!match) return { line }
  const refs = match[0]
  return {
    line: line.slice(0, match.index).trimEnd(),
    pr: Number(refs.match(/#(\d+)/)?.[1]) || undefined,
    commit: refs.match(/`([0-9a-f]{7,40})`/)?.[1],
    authors: handlesIn(refs),
  }
}

export const parseEntry = (text, sectionType) => {
  const emoji = splitEmoji(text)
  if (emoji.type) {
    const [first, ...rest] = emoji.text.split('\n')
    const refs = readTrailingRefs(first)
    return {
      type: emoji.type,
      pr: refs.pr,
      commit: refs.commit,
      authors: refs.authors ?? [],
      summary: [refs.line, ...rest].join('\n').trim(),
    }
  }
  const github = text.match(GITHUB_PREFIX)
  if (github && (github[1] || github[2] || github[3]))
    return {
      type: sectionType,
      pr: github[1] ? Number(github[1]) : undefined,
      commit: github[2],
      authors: github[3] ? handlesIn(github[3]) : [],
      summary: text.slice(github[0].length),
    }
  const plain = text.match(PLAIN_PREFIX)
  const summary = plain ? text.slice(plain[0].length) : text
  return {
    type: DEPENDENCIES.test(summary) ? 'dependencies' : sectionType,
    commit: plain?.[1],
    summary,
  }
}

const dedent = lines => lines.map(line => line.replace(/^ {2}/, ''))

const isGroupLabel = (head, body) =>
  !splitEmoji(head).type &&
  !GITHUB_PREFIX.test(head) &&
  !PLAIN_PREFIX.test(head) &&
  !DEPENDENCIES.test(head) &&
  body.some(line => line.startsWith('  - '))

const splitBullets = lines => {
  const bullets = []
  for (const line of lines) {
    if (line.startsWith('- ')) bullets.push([line.slice(2)])
    else if (bullets.length) bullets.at(-1).push(line)
  }
  return bullets
}

const expandBullet = ([head, ...body]) =>
  isGroupLabel(head, body)
    ? splitBullets(dedent(body)).map(lines => lines.join('\n').trim())
    : [
        dedent([head, ...body])
          .join('\n')
          .trim(),
      ]

export const parseChangelog = markdown => {
  const releases = []
  let release
  let section = 'fix'
  let buffer = []
  const flush = () => {
    if (release)
      release.entries.push(
        ...splitBullets(buffer)
          .flatMap(expandBullet)
          .map(text => parseEntry(text, section))
      )
    buffer = []
  }
  for (const line of markdown.split('\n')) {
    const version = line.match(/^## (\S+)\s*$/)
    const heading = line.match(/^### (.+?)\s*$/)
    const date = line.trim().match(DATE_LINE)
    if (version) {
      flush()
      section = 'fix'
      release = { version: version[1], entries: [] }
      releases.push(release)
    } else if (heading && SECTION_TYPES[heading[1].toLowerCase()]) {
      flush()
      section = SECTION_TYPES[heading[1].toLowerCase()]
    } else if (date && release && !release.date) release.date = date[1]
    else buffer.push(line)
  }
  flush()
  return releases
}
