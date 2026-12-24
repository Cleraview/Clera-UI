import fs from 'fs'
import path from 'path'
import { gzipSync } from 'zlib'
import { createProcessor } from '@mdx-js/mdx'
import GithubSlugger from 'github-slugger'
import remarkGfm from 'remark-gfm'

export const SEARCH_BUDGETS = { titles: 40 * 1024, content: 150 * 1024 }

export const SEARCH_GROUPS = [
  'Components',
  'Hooks',
  'Charts',
  'Foundations',
  'Tokens',
  'Guides',
]

const SECTION_DEPTHS = new Set([2, 3])
const MAX_SECTION_TEXT = 1600
const TEXT_ATTRIBUTES = new Set(['alt', 'caption', 'description', 'label', 'title'])
const SKIPPED_ELEMENTS = new Set([
  'CodeBlock',
  'DocTab',
  'DocTabs',
  'Meta',
  'Source',
  'TableOfContents',
])
const SKIPPED_NODES = new Set([
  'code',
  'mdxjsEsm',
  'mdxFlowExpression',
  'mdxTextExpression',
  'html',
])

const processor = createProcessor({ format: 'mdx', remarkPlugins: [remarkGfm] })

const squash = text => text.replace(/\s+/g, ' ').trim()

const textOf = node => {
  if (SKIPPED_NODES.has(node.type)) return ''
  if (node.type === 'text' || node.type === 'inlineCode') return node.value
  const isElement =
    node.type === 'mdxJsxFlowElement' || node.type === 'mdxJsxTextElement'
  if (isElement && SKIPPED_ELEMENTS.has(node.name)) return ''
  const attributes = isElement
    ? (node.attributes ?? [])
        .filter(
          attribute =>
            attribute.type === 'mdxJsxAttribute' &&
            TEXT_ATTRIBUTES.has(attribute.name) &&
            typeof attribute.value === 'string'
        )
        .map(attribute => attribute.value)
    : []
  const children = (node.children ?? []).map(textOf)
  const separator = node.type === 'paragraph' || isElement ? ' ' : ''
  return [...attributes, ...children].join(separator)
}

const headingText = node => squash((node.children ?? []).map(textOf).join(''))

const groupOf = (page, landingGroups) => {
  if (landingGroups.has(page.title)) return landingGroups.get(page.title)
  if (page.title.startsWith('Foundations/Tokens')) return 'Tokens'
  const [first] = page.title.split('/')
  return page.title.includes('/') && SEARCH_GROUPS.includes(first)
    ? first
    : 'Guides'
}

const skipQuoted = (source, start) => {
  const quote = source[start]
  let i = start + 1
  while (i < source.length && source[i] !== quote) {
    if (source[i] === '\\') i += 1
    i += 1
  }
  return i
}

export const propNamesOf = source => {
  const start = source.search(/\bargTypes\s*:\s*\{/)
  if (start < 0) return []
  const names = []
  let depth = 0
  let token = ''
  for (let i = source.indexOf('{', start); i < source.length; i += 1) {
    const char = source[i]
    if (char === '"' || char === "'" || char === '`') {
      i = skipQuoted(source, i)
      token = ''
    } else if (char === '{') {
      depth += 1
      token = ''
    } else if (char === '}') {
      depth -= 1
      token = ''
      if (depth === 0) break
    } else if (char === ':' && depth === 1 && /^\w+$/.test(token.trim())) {
      names.push(token.trim())
      token = ''
    } else if (char === ',' || char === '\n') {
      token = ''
    } else {
      token += char
    }
  }
  return [...new Set(names)]
}

export const sectionsOf = source => {
  const tree = processor.parse(source)
  const slugger = new GithubSlugger()
  const sections = [{ heading: undefined, anchor: undefined, parts: [] }]

  const walk = node => {
    if (node.type === 'heading') {
      const text = headingText(node)
      const anchor = slugger.slug(text)
      if (SECTION_DEPTHS.has(node.depth))
        sections.push({ heading: text, anchor, parts: [] })
      return
    }
    if (
      node.type === 'paragraph' ||
      node.type === 'listItem' ||
      node.type === 'tableRow'
    ) {
      sections.at(-1).parts.push(textOf(node))
      return
    }
    const isElement =
      node.type === 'mdxJsxFlowElement' || node.type === 'mdxJsxTextElement'
    if (isElement && !SKIPPED_ELEMENTS.has(node.name)) {
      const own = (node.attributes ?? [])
        .filter(
          attribute =>
            attribute.type === 'mdxJsxAttribute' &&
            TEXT_ATTRIBUTES.has(attribute.name) &&
            typeof attribute.value === 'string'
        )
        .map(attribute => attribute.value)
      if (own.length) sections.at(-1).parts.push(own.join(' '))
    }
    if (SKIPPED_NODES.has(node.type)) return
    for (const child of node.children ?? []) walk(child)
  }

  walk(tree)
  return sections.map(section => ({
    heading: section.heading,
    anchor: section.anchor,
    text: squash(section.parts.join(' ')).slice(0, MAX_SECTION_TEXT),
  }))
}

export const buildSearch = ({ pages, landingPages, outDir }) => {
  const landingGroups = new Map(
    [...landingPages].map(([group, title]) => [title, group])
  )
  const titles = []
  const contents = []

  for (const page of pages) {
    const group = SEARCH_GROUPS.indexOf(groupOf(page, landingGroups))
    const href = `/${page.slug}/`
    const props = page.stories
      .flatMap(file => propNamesOf(fs.readFileSync(file, 'utf8')))
      .filter((name, i, all) => all.indexOf(name) === i)
    const sections = sectionsOf(fs.readFileSync(page.file, 'utf8'))

    sections.forEach((section, i) => {
      const id = section.anchor ? `${page.slug}#${section.anchor}` : page.slug
      if (i > 0 && !section.heading) return
      titles.push({
        id,
        g: group,
        p: page.label,
        ...(section.heading ? { h: section.heading } : {}),
        u: section.anchor ? `${href}#${section.anchor}` : href,
        ...(i === 0 && props.length ? { k: props.join(' ') } : {}),
      })
      const text = i === 0 ? section.text || page.description : section.text
      if (text) contents.push({ id, t: text })
    })
  }

  fs.rmSync(outDir, { recursive: true, force: true })
  fs.mkdirSync(outDir, { recursive: true })
  const write = (name, data) => {
    const body = JSON.stringify(data)
    fs.writeFileSync(path.join(outDir, name), body)
    return gzipSync(body).length
  }
  const sizes = {
    titles: write('titles.json', { groups: SEARCH_GROUPS, docs: titles }),
    content: write('content.json', { docs: contents }),
  }
  const over = Object.entries(SEARCH_BUDGETS).filter(
    ([name, budget]) => sizes[name] > budget
  )
  if (over.length)
    throw new Error(
      `Search index over budget: ${over
        .map(
          ([name, budget]) =>
            `${name} ${Math.round(sizes[name] / 1024)} KB gzipped, limit ${budget / 1024} KB`
        )
        .join(', ')}`
    )
  return { entries: titles.length, sizes }
}
