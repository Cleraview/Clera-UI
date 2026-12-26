import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import {
  buildComponentIndex,
  componentsInText,
} from '../packages/docs/scripts/_utils/componentIndex.mjs'
import { publishedPackages } from '../packages/docs/scripts/_utils/publishedPackages.mjs'
import { splitEmoji, typeRank } from './change-types.mjs'

const REPO_ROOT = path.resolve(
  process.env.CHANGELOG_REPO_ROOT ??
    path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
)
const MIN_GROUP_SIZE = 2
const DATE_LINE = /^`\d{4}-\d{2}-\d{2}`$/
const SECTION_HEADING = /^### .+ Changes\s*$/i

const today = () =>
  process.env.CHANGELOG_DATE ?? new Date().toISOString().slice(0, 10)

export const splitEntries = lines => {
  const entries = []
  for (const line of lines) {
    if (SECTION_HEADING.test(line)) continue
    if (line.startsWith('- ')) entries.push([line])
    else if (entries.length) entries.at(-1).push(line)
  }
  return entries.map(entry => {
    while (entry.length && !entry.at(-1).trim()) entry.pop()
    return entry
  })
}

const indent = entry => entry.map(line => (line ? `  ${line}` : line))

const groupEntries = (entries, index) => {
  const tagged = entries.map(lines => ({
    lines,
    type: splitEmoji(lines[0].slice(2)).type,
    components: componentsInText(lines.join('\n'), index),
  }))
  const counts = new Map()
  for (const entry of tagged)
    if (entry.type !== 'breaking')
      for (const id of entry.components)
        counts.set(id, (counts.get(id) ?? 0) + 1)

  const byType = (a, b) => typeRank(a.type) - typeRank(b.type)
  const groups = new Map()
  const loose = []
  for (const entry of tagged) {
    const owner =
      entry.type === 'breaking'
        ? undefined
        : entry.components
            .filter(id => (counts.get(id) ?? 0) >= MIN_GROUP_SIZE)
            .sort((a, b) => counts.get(b) - counts.get(a))[0]
    if (owner) groups.set(owner, [...(groups.get(owner) ?? []), entry])
    else loose.push(entry)
  }

  const grouped = [...groups]
    .filter(([, items]) => items.length >= MIN_GROUP_SIZE)
    .sort(
      ([a, x], [b, y]) =>
        y.length - x.length ||
        index.pages[a].label.localeCompare(index.pages[b].label)
    )
  const singles = [...groups]
    .filter(([, items]) => items.length < MIN_GROUP_SIZE)
    .flatMap(([, items]) => items)
  const rest = [...loose, ...singles].sort(byType)
  const breaking = rest.filter(entry => entry.type === 'breaking')
  const others = rest.filter(entry => entry.type !== 'breaking')

  return [
    ...breaking.flatMap(entry => entry.lines),
    ...grouped.flatMap(([id, items]) => [
      `- ${index.pages[id].label}`,
      ...items.sort(byType).flatMap(entry => indent(entry.lines)),
    ]),
    ...others.flatMap(entry => entry.lines),
  ]
}

export const formatNewestSection = (markdown, index, date = today()) => {
  const lines = markdown.split('\n')
  const start = lines.findIndex(line => line.startsWith('## '))
  if (start < 0) return markdown
  const next = lines.findIndex((line, i) => i > start && line.startsWith('## '))
  const end = next < 0 ? lines.length : next
  const body = lines.slice(start + 1, end)
  if (body.some(line => DATE_LINE.test(line.trim()))) return markdown
  const section = [
    lines[start],
    '',
    `\`${date}\``,
    '',
    ...groupEntries(splitEntries(body), index),
    '',
  ]
  return [...lines.slice(0, start), ...section, ...lines.slice(end)].join('\n')
}

export const formatChangelogs = () => {
  for (const { dir } of publishedPackages(REPO_ROOT)) {
    const file = path.join(REPO_ROOT, 'packages', dir, 'CHANGELOG.md')
    if (!fs.existsSync(file)) continue
    const index = buildComponentIndex(REPO_ROOT, [dir])
    const before = fs.readFileSync(file, 'utf8')
    const after = formatNewestSection(before, index)
    if (after !== before) {
      fs.writeFileSync(file, after)
      console.log(`format-changelog: ${path.relative(REPO_ROOT, file)}`)
    }
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) formatChangelogs()
