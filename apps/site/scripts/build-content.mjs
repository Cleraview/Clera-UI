import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import config from '../content.config.mjs'
import { buildNav } from './nav.mjs'

const APP_ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '..'
)
const WORKSPACE_ROOT = path.resolve(APP_ROOT, '../..')
const PACKAGES_ROOT = path.join(WORKSPACE_ROOT, 'packages')
const CONTENT_DIR = path.join(APP_ROOT, 'src/content')
const PUBLIC_DIR = path.join(APP_ROOT, 'public')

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

const storiesTags = file => {
  const list = metaSource(file).match(/\btags:\s*\[([^\]]*)\]/)?.[1]
  return list ? [...list.matchAll(/['"`]([^'"`]+)['"`]/g)].map(m => m[1]) : []
}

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
    tags: primary ? storiesTags(primary) : [],
    file,
    stories: [
      ...(primary ? [primary] : []),
      ...Object.values(stories).filter(story => story !== primary),
    ],
  }
}

const relativeImport = file => {
  const relative = path
    .relative(CONTENT_DIR, file)
    .replace(/\\/g, '/')
    .replace(/\.tsx?$/, '')
  return relative.startsWith('.') ? relative : `./${relative}`
}

const writeIfChanged = (file, content) => {
  if (fs.existsSync(file) && fs.readFileSync(file, 'utf8') === content) return
  fs.writeFileSync(file, content)
}

const copyDir = (from, to) => {
  if (!fs.existsSync(from)) return
  fs.mkdirSync(to, { recursive: true })
  fs.cpSync(from, to, { recursive: true })
}

const main = () => {
  const all = walk(PACKAGES_ROOT)
    .filter(
      file =>
        file.endsWith('.mdx') && file.includes(`${path.sep}src${path.sep}`)
    )
    .map(readPage)
    .filter(Boolean)

  const wanted = new Set(config.pages)
  const pages = all
    .filter(page => wanted.has(page.title))
    .sort((a, b) => a.title.localeCompare(b.title))

  const missing = config.pages.filter(
    title => !pages.some(page => page.title === title)
  )
  if (missing.length) {
    throw new Error(
      `content.config.mjs lists pages with no MDX file: ${missing.join(', ')}`
    )
  }

  fs.mkdirSync(CONTENT_DIR, { recursive: true })

  const index = pages.map(({ title, slug, description }) => ({
    title,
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
      buildNav(all, config.pages, config.nav, slugOf),
      null,
      2
    )}\n`
  )

  const loaders = pages
    .map(page => {
      const imports = [page.file, ...page.stories]
        .map(file => `import(${JSON.stringify(relativeImport(file))})`)
        .join(',\n      ')
      return `  ${JSON.stringify(page.slug)}: dynamic(() =>
    Promise.all([
      ${imports},
    ]).then(([mdx, ...stories]) => docPage(mdx.default, stories))
  ),`
    })
    .join('\n')

  writeIfChanged(
    path.join(CONTENT_DIR, 'pages.generated.tsx'),
    `'use client'

import dynamic from 'next/dynamic'
import { docPage } from '~/components/docs/DocPage'

export const pageComponents = {
${loaders}
}
`
  )

  copyDir(path.join(PACKAGES_ROOT, 'ui/public'), PUBLIC_DIR)
  copyDir(
    path.join(PACKAGES_ROOT, 'docs/src/assets'),
    path.join(PUBLIC_DIR, 'assets')
  )
  copyDir(
    path.join(PACKAGES_ROOT, 'ui/src/assets/images/themes'),
    path.join(PUBLIC_DIR, 'images/themes')
  )

  console.log(`docs content: ${pages.length} of ${all.length} pages enabled`)
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main()
