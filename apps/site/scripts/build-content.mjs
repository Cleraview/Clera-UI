import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { toId } from 'storybook/internal/csf'
import { getStorySortParameter } from 'storybook/internal/csf-tools'
import { sortStoriesV7 } from 'storybook/internal/preview-api'
import { buildSearch } from './build-search.mjs'
import { buildNav, landingPages } from './nav.mjs'
import { buildChangelog } from '@clera/docs/scripts/build-changelog'
import { buildClassCatalog } from '@clera/editor/scripts/generate-class-catalog'
import { buildTailwindSource } from '@clera/editor/scripts/generate-tailwind-source'
import { readPage } from '@clera/docs/scripts/readPage'
import { slugOf } from '@clera/docs/scripts/slugOf'
import { mdxSources } from '@clera/docs/scripts/walk'

const APP_ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '..'
)
const WORKSPACE_ROOT = path.resolve(APP_ROOT, '../..')
const PACKAGES_ROOT = path.join(WORKSPACE_ROOT, 'packages')
const CONTENT_DIR = path.join(APP_ROOT, 'src/content')
const PUBLIC_DIR = path.join(APP_ROOT, 'public')
const ROUTES_DIR = path.join(APP_ROOT, 'src/app/(docs)/(pages)')
const PREVIEW_ROUTES_DIR = path.join(APP_ROOT, 'src/app/preview')
const ROUTE_FILES = ['page.tsx', 'content.tsx']
const STORYBOOK_PREVIEW = path.join(
  WORKSPACE_ROOT,
  'apps/storybook/.storybook/preview.tsx'
)
const UNPUBLISHED_TAGS = ['hidden', '!site']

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

const hasPlayground = page =>
  page.stories.length > 0 &&
  fs.readFileSync(page.file, 'utf8').includes('<Playground')

const storyImports = (page, dir) =>
  page.stories.map((file, i) => ({
    name: `stories${i}`,
    from: relativeImport(file, dir),
  }))

const routeContent = (page, dir) => {
  const stories = storyImports(page, dir)
  const previewArgument = hasPlayground(page)
    ? `, ${JSON.stringify(page.slug)}`
    : ''
  return `'use client'

import Content from ${JSON.stringify(relativeImport(page.file, dir))}
${stories.map(story => `import * as ${story.name} from ${JSON.stringify(story.from)}`).join('\n')}
import { docPage } from '~/components/docs/DocPage'

export default docPage(Content, [${stories.map(story => story.name).join(', ')}], ${JSON.stringify(page.title)}${previewArgument})
`
}

const previewContent = (page, dir) => {
  const stories = storyImports(page, dir)
  return `'use client'

${stories.map(story => `import * as ${story.name} from ${JSON.stringify(story.from)}`).join('\n')}
import { previewPage } from '~/components/preview/PreviewPage'

export default previewPage([${stories.map(story => story.name).join(', ')}])
`
}

const previewRoutePage = `import type { Metadata } from 'next'
import Content from './content'

export const metadata: Metadata = {
  title: 'Playground preview',
  robots: { index: false, follow: false },
}

export default function Page() {
  return <Content />
}
`

const routePage =
  page => `import { docMetadata } from '~/components/docs/_utils/docMetadata'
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

const writePreviewRoutes = pages => {
  const keep = new Set()
  for (const page of pages.filter(hasPlayground)) {
    const dir = path.join(PREVIEW_ROUTES_DIR, ...page.slug.split('/'))
    const files = {
      'content.tsx': previewContent(page, dir),
      'page.tsx': previewRoutePage,
    }
    for (const name of ROUTE_FILES) {
      const file = path.join(dir, name)
      keep.add(file)
      writeIfChanged(file, files[name])
    }
  }
  removeStaleRoutes(PREVIEW_ROUTES_DIR, keep)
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

export const buildContent = async () => {
  const all = mdxSources(PACKAGES_ROOT).map(readPage).filter(Boolean)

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
          {
            title: page.title,
            href: `/${page.slug}/`,
            tags: page.tags,
            description: page.description ?? '',
          },
        ])
      ),
      null,
      2
    )}\n`
  )

  await buildChangelog(path.join(CONTENT_DIR, 'changelog.generated.json'))
  await Promise.all([
    buildClassCatalog(path.join(PUBLIC_DIR, 'playground/classCatalog.json')),
    buildTailwindSource(
      path.join(PUBLIC_DIR, 'playground/tailwindSource.json')
    ),
  ])

  writeRoutes(pages)
  writePreviewRoutes(pages)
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

if (process.argv[1] === fileURLToPath(import.meta.url)) await buildContent()
