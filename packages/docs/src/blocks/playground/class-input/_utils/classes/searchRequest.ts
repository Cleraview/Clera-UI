import type { ClassCatalog, ClassEntry, ClassSource } from './classCatalog'

export const SOURCE_ORDER: Record<ClassSource, number> = {
  token: 0,
  variant: 1,
  tailwind: 2,
  custom: 3,
  plugin: 4,
  key: 5,
}

export interface SearchRequest {
  catalog: ClassCatalog
  variant: string
  base: string
  used: ReadonlySet<string>
}

export interface RankedEntry {
  entry: ClassEntry
  score: number
  quality: number
  query: string
}

export const isUsed = (entry: ClassEntry, { variant, used }: SearchRequest) =>
  used.size > 0 && used.has(`${variant}${entry.className}`)

const searchableCache = new WeakMap<ClassCatalog, ClassEntry[]>()

export const searchableEntries = (catalog: ClassCatalog) => {
  const cached = searchableCache.get(catalog)
  if (cached) return cached
  const entries = [...catalog.classes, ...catalog.variants]
  searchableCache.set(catalog, entries)
  return entries
}
