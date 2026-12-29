import { MAX_SUGGESTIONS, type ClassSuggestions } from './suggestClasses'
import type { ClassCatalog, ClassEntry } from './classCatalog'

const sortedCache = new WeakMap<ClassCatalog, ClassEntry[]>()

const sortKey = (entry: ClassEntry) =>
  (entry.alias ?? entry.className).replace(/^[^a-z0-9]+/i, '')

const byName = (left: ClassEntry, right: ClassEntry) =>
  sortKey(left).localeCompare(sortKey(right), 'en', { numeric: true }) ||
  left.className.localeCompare(right.className)

const sortedClasses = (catalog: ClassCatalog) => {
  const cached = sortedCache.get(catalog)
  if (cached) return cached
  const sorted = [...catalog.classes].sort(byName)
  sortedCache.set(catalog, sorted)
  return sorted
}

export const browseClasses = (
  catalog: ClassCatalog | null,
  variant = '',
  limit = MAX_SUGGESTIONS,
  used: ReadonlySet<string> = new Set()
): ClassSuggestions => {
  if (!catalog) return { items: [], total: 0 }
  const available = sortedClasses(catalog).filter(
    entry => !used.has(`${variant}${entry.className}`)
  )
  return {
    total: available.length,
    items: available
      .slice(0, limit)
      .map(entry => ({ ...entry, value: `${variant}${entry.className}` })),
  }
}
