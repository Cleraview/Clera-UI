import fs from 'fs'

const metaSource = file => {
  const source = fs.readFileSync(file, 'utf8')
  const start = source.search(/const meta\b|export default\s*\{/)
  return start < 0 ? source : source.slice(start)
}

export const tagList = list =>
  list ? [...list.matchAll(/['"`]([^'"`]+)['"`]/g)].map(match => match[1]) : []

export const storiesTitle = file =>
  metaSource(file).match(/\btitle:\s*['"`]([^'"`]+)['"`]/)?.[1]

export const storiesTags = file =>
  tagList(metaSource(file).match(/\btags:\s*\[([^\]]*)\]/)?.[1])
