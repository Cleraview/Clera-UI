import fs from 'fs'
import path from 'path'

const SKIP_DIRS = new Set([
  'node_modules',
  '__tests__',
  '__stories__',
  '__mocks__',
])
const SOURCE_FILE = /\.(ts|tsx)$/
const DEFINITION =
  /export\s+(?:declare\s+)?(?:default\s+)?(?:const|let|function|class|interface|type|enum)\s+([A-Za-z_]\w*)/g
const LOCAL_EXPORT = /export\s*\{([^}]*)\}(?!\s*from)/g
const META_TITLE = /^ {2}title:\s*['"]([^'"]+)['"]/m
const META_COMPONENT = /^ {2}component:\s*([A-Za-z_]\w*)/m
const META_START = /^(?:const meta\b|export default\s*\{)/m

export const docIdOf = title =>
  `${title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')}--docs`

const listDirs = dir =>
  fs.existsSync(dir)
    ? fs
        .readdirSync(dir, { withFileTypes: true })
        .filter(entry => entry.isDirectory())
    : []

const findStoryFolders = dir =>
  listDirs(dir).flatMap(entry => {
    if (entry.name === 'node_modules') return []
    const full = path.join(dir, entry.name)
    if (entry.name === '__stories__') return [dir]
    return findStoryFolders(full)
  })

const readStories = folder => {
  const dir = path.join(folder, '__stories__')
  return fs
    .readdirSync(dir)
    .filter(file => /\.stories\.tsx?$/.test(file))
    .flatMap(file => {
      const content = fs.readFileSync(path.join(dir, file), 'utf8')
      const start = content.search(META_START)
      const source = start < 0 ? content : content.slice(start)
      const title = source.match(META_TITLE)?.[1]
      if (!title) return []
      return [{ title, component: source.match(META_COMPONENT)?.[1] }]
    })
}

const sourceFiles = (dir, owners) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory())
      return SKIP_DIRS.has(entry.name) || owners.has(full)
        ? []
        : sourceFiles(full, owners)
    return SOURCE_FILE.test(entry.name) &&
      !/\.(test|stories)\.tsx?$/.test(entry.name)
      ? [full]
      : []
  })

const exportedNames = file => {
  const source = fs.readFileSync(file, 'utf8')
  const local = [...source.matchAll(LOCAL_EXPORT)].flatMap(([, list]) =>
    list
      .split(',')
      .map(part =>
        part
          .trim()
          .split(/\s+as\s+/)
          .at(-1)
          ?.replace(/^type\s+/, '')
          .trim()
      )
      .filter(Boolean)
  )
  return [...[...source.matchAll(DEFINITION)].map(([, name]) => name), ...local]
}

const labelOf = title => title.split('/').at(-1)

export const buildComponentIndex = (repoRoot, packageDirs) => {
  const pages = {}
  const names = new Map()
  const folders = []

  for (const dir of packageDirs) {
    const src = path.join(repoRoot, 'packages', dir, 'src')
    const storyFolders = findStoryFolders(src)
    const owners = new Set(storyFolders)
    for (const folder of storyFolders) {
      const stories = readStories(folder)
      if (!stories.length) continue
      const primary = stories.reduce((shortest, story) =>
        story.title.length < shortest.title.length ? story : shortest
      )
      for (const story of stories) {
        const id = docIdOf(story.title)
        pages[id] = { id, title: story.title, label: labelOf(story.title) }
        if (story.component) names.set(story.component, id)
      }
      const primaryId = docIdOf(primary.title)
      folders.push({
        dir: path.relative(repoRoot, folder).split(path.sep).join('/'),
        id: primaryId,
      })
      for (const file of sourceFiles(folder, owners))
        for (const name of exportedNames(file))
          if (!names.has(name)) names.set(name, primaryId)
    }
  }

  folders.sort((left, right) => right.dir.length - left.dir.length)
  return { pages, names, folders }
}

const CODE_SPAN = /`<?\/?([A-Z]\w*|use[A-Z]\w*)[^`]*`/g

export const componentsInText = (text, index) => {
  const found = new Set()
  for (const [, name] of text.matchAll(CODE_SPAN)) {
    const id = index.names.get(name)
    if (id) found.add(id)
  }
  return [...found]
}

export const componentsInFiles = (files, index) => {
  const found = new Set()
  for (const file of files) {
    const folder = index.folders.find(entry => file.startsWith(`${entry.dir}/`))
    if (folder) found.add(folder.id)
  }
  return [...found]
}
