import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { toId } from 'storybook/internal/csf'
import { getStorySortParameter } from 'storybook/internal/csf-tools'
import { sortStoriesV7 } from 'storybook/internal/preview-api'
import { buildSearch } from './build-search.mjs'
import { buildNav, landingPages } from './nav.mjs'

const APP_ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '..'
)
const WORKSPACE_ROOT = path.resolve(APP_ROOT, '../..')
const PACKAGES_ROOT = path.join(WORKSPACE_ROOT, 'packages')
const CONTENT_DIR = path.join(APP_ROOT, 'src/content')
const PUBLIC_DIR = path.join(APP_ROOT, 'public')
const ROUTES_DIR = path.join(APP_ROOT, 'src/app/(docs)/(pages)')
const ROUTE_FILES = ['page.tsx', 'content.tsx']
const STORYBOOK_PREVIEW = path.join(
  WORKSPACE_ROOT,
  'apps/storybook/.storybook/preview.tsx'
)
const UNPUBLISHED_TAGS = ['hidden', '!site']

const walk = dir =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    if (entry.name === 'node_modules' || entry.name.startsWith('.')) return []
    const full = path.join(dir, entry.name)
    return entry.isDirectory() ? walk(full) : [full]
  })

export const slugOf = title =>
  title
    .split('/')
    .map(part =>
      part
        .trim()
        .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')
    )
    .join('/')

const resolveImport = (from, request) => {
  const base = request.startsWith('@/')
    ? path.join(packageSrcOf(from), request.slice(2))
    : path.resolve(path.dirname(from), request)
  const candidates = ['', '.tsx', '.ts', '/index.tsx', '/index.ts'].map(
    ext => base + ext
  )
  return candidates.find(
    file => fs.existsSync(file) && fs.statSync(file).isFile()
  )
}

const packageSrcOf = file => {
  let current = path.dirname(file)
  while (current !== path.dirname(current)) {
    if (
      fs.existsSync(path.join(current, 'package.json')) &&
      fs.existsSync(path.join(current, 'src'))
    )
      return path.join(current, 'src')
    current = path.dirname(current)
  }
  throw new Error(`No package for ${file}`)
}

const metaSource = file => {
  const source = fs.readFileSync(file, 'utf8')
  const start = source.search(/const meta\b|export default\s*\{/)
  return start < 0 ? source : source.slice(start)
}

const storiesTitle = file =>
  metaSource(file).match(/\btitle:\s*['"`]([^'"`]+)['"`]/)?.[1]

const tagList = list =>
  list ? [...list.matchAll(/['"`]([^'"`]+)['"`]/g)].map(m => m[1]) : []

const storiesTags = file =>
  tagList(metaSource(file).match(/\btags:\s*\[([^\]]*)\]/)?.[1])

const introOf = source => {
  const lines = source.split('\n').map(line => line.trim())
  const heading = lines.findIndex(line => /^# /.test(line))
  if (heading < 0) return undefined
  const intro = lines
    .slice(heading + 1)
    .find(line => line && !line.startsWith('<') && !line.startsWith('#'))
  return intro?.replace(/[*_`]/g, '')
}

export const readPage = file => {
  const source = fs.readFileSync(file, 'utf8')
  const stories = {}
  for (const match of source.matchAll(
    /import\s+\*\s+as\s+(\w+)\s+from\s+['"]([^'"]+\.stories)['"]/g
  )) {
    const resolved = resolveImport(file, match[2])
    if (resolved) stories[match[1]] = resolved
  }

  const meta = source.match(/<Meta\b([^>]*)\/?>/)?.[1] ?? ''
  const metaOf = meta.match(/of=\{(\w+)\}/)?.[1]
  const title =
    meta.match(/title=["']([^"']+)["']/)?.[1] ??
    (metaOf && stories[metaOf] ? storiesTitle(stories[metaOf]) : undefined)

  if (!title) return undefined

  const primary = metaOf ? stories[metaOf] : undefined
  return {
    title,
    slug: slugOf(title),
    description: introOf(source),
    tags: [
      ...tagList(meta.match(/tags=\{\[([^\]]*)\]\}/)?.[1]),
      ...(primary ? storiesTags(primary) : []),
    ],
    file,
    stories: [
      ...(primary ? [primary] : []),
      ...Object.values(stories).filter(story => story !== primary),
    ],
  }
}

const relativeImport = (file, from = CONTENT_DIR) => {
  const relative = path
    .relative(from, file)
    .replace(/\\/g, '/')
    .replace(/\.tsx?$/, '')
  return relative.startsWith('.') ? relative : `./${relative}`
}

const writeIfChanged = (file, content) => {
  if (fs.existsSync(file) && fs.readFileSync(file, 'utf8') === content) return
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, content)
}

const routeContent = (page, dir) => {
  const stories = page.stories.map((file, i) => ({
    name: `stories${i}`,
    from: relativeImport(file, dir),
  }))
  return `'use client'

import Content from ${JSON.stringify(relativeImport(page.file, dir))}
${stories.map(story => `import * as ${story.name} from ${JSON.stringify(story.from)}`).join('\n')}
import { docPage } from '~/components/docs/DocPage'

export default docPage(Content, [${stories.map(story => story.name).join(', ')}])
`
}

const routePage =
  page => `import { docMetadata } from '~/components/docs/docMetadata'
import Content from './content'

export const metadata = docMetadata(${JSON.stringify(page.slug)})

export default function Page() {
  return <Content />
}
`

const removeStaleRoutes = (dir, keep) => {
  if (!fs.existsSync(dir)) return
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      removeStaleRoutes(full, keep)
      if (!fs.readdirSync(full).length) fs.rmdirSync(full)
    } else if (!keep.has(full)) fs.rmSync(full)
  }
}

const writeRoutes = pages => {
  const keep = new Set()
  for (const page of pages) {
    const dir = path.join(ROUTES_DIR, ...page.slug.split('/'))
    const files = {
      'content.tsx': routeContent(page, dir),
      'page.tsx': routePage(page),
    }
    for (const name of ROUTE_FILES) {
      const file = path.join(dir, name)
      keep.add(file)
      writeIfChanged(file, files[name])
    }
  }
  removeStaleRoutes(ROUTES_DIR, keep)
}

const copyDir = (from, to) => {
  if (!fs.existsSync(from)) return
  fs.mkdirSync(to, { recursive: true })
  fs.cpSync(from, to, { recursive: true })
}

export const isPublished = page =>
  !page.tags.some(tag => UNPUBLISHED_TAGS.includes(tag))

export const sortPages = pages => {
  const sortParameter = getStorySortParameter(
    fs.readFileSync(STORYBOOK_PREVIEW, 'utf8')
  )
  const entries = pages.map((page, index) => ({
    id: `page-${index}--docs`,
    title: page.title,
    name: 'Docs',
    type: 'docs',
    importPath: page.file,
  }))
  return sortStoriesV7(entries, sortParameter, []).map(
    entry => pages[Number(entry.id.slice(5, -6))]
  )
}

const assertUniqueSlugs = pages => {
  const seen = new Map()
  for (const page of pages) {
    const other = seen.get(page.slug)
    if (other)
      throw new Error(
        `Docs pages "${other.title}" and "${page.title}" share the URL /${page.slug}/`
      )
    seen.set(page.slug, page)
  }
}

export const buildContent = () => {
  const all = walk(PACKAGES_ROOT)
    .filter(
      file =>
        file.endsWith('.mdx') && file.includes(`${path.sep}src${path.sep}`)
    )
    .map(readPage)
    .filter(Boolean)

  const pages = sortPages(all.filter(isPublished))
  for (const page of pages) page.label = page.title.split('/').pop()
  for (const [group, title] of landingPages(pages))
    Object.assign(
      pages.find(page => page.title === title),
      {
        slug: slugOf(group),
        label: group,
      }
    )
  assertUniqueSlugs(pages)

  fs.mkdirSync(CONTENT_DIR, { recursive: true })

  const index = pages.map(({ title, label, slug, description }) => ({
    title,
    label,
    slug,
    description: description ?? '',
  }))
  writeIfChanged(
    path.join(CONTENT_DIR, 'index.generated.ts'),
    `export const pages = ${JSON.stringify(index, null, 2)} as const\n`
  )

  writeIfChanged(
    path.join(CONTENT_DIR, 'nav.generated.ts'),
    `import type { DocNavSection } from './nav'\n\nexport const navSections: DocNavSection[] = ${JSON.stringify(
      buildNav(pages, slugOf),
      null,
      2
    )}\n`
  )

  writeIfChanged(
    path.join(CONTENT_DIR, 'storybookLinks.generated.json'),
    `${JSON.stringify(
      Object.fromEntries(
        pages.map(page => [
          toId(page.title, 'Docs'),
          { title: page.title, href: `/${page.slug}/` },
        ])
      ),
      null,
      2
    )}\n`
  )

  writeRoutes(pages)
  const search = buildSearch({
    pages,
    landingPages: landingPages(pages),
    outDir: path.join(PUBLIC_DIR, 'search'),
  })

  copyDir(path.join(PACKAGES_ROOT, 'ui/public'), PUBLIC_DIR)
  copyDir(
    path.join(PACKAGES_ROOT, 'docs/src/assets'),
    path.join(PUBLIC_DIR, 'assets')
  )
  copyDir(
    path.join(PACKAGES_ROOT, 'ui/src/assets/images/themes'),
    path.join(PUBLIC_DIR, 'images/themes')
  )

  console.log(
    `docs content: ${pages.length} pages published, ${all.length - pages.length} tagged ${UNPUBLISHED_TAGS.join(' or ')}`
  )
  console.log(
    `docs search: ${search.entries} entries, titles ${Math.round(search.sizes.titles / 1024)} KB gzipped, content ${Math.round(search.sizes.content / 1024)} KB gzipped`
  )

}

if (process.argv[1] === fileURLToPath(import.meta.url)) buildContent()
