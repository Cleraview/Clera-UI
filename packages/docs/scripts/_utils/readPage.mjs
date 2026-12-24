import fs from 'fs'
import { introOf } from './introOf.mjs'
import { resolveImport } from './resolveImport.mjs'
import { readSiteConfig, resolveConfig } from './siteConfig.mjs'
import { slugOf } from './slugOf.mjs'
import { storiesTags, storiesTitle, tagList } from './storiesMeta.mjs'

const siteConfig = readSiteConfig()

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
    description: resolveConfig(introOf(source), siteConfig),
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
