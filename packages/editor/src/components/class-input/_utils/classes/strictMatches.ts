import { compactFormsOf, withoutDashes } from './compactName'
import { createNarrowedSearch } from './narrowedSearch'
import {
  SOURCE_ORDER,
  isUsed,
  searchableEntries,
  type RankedEntry,
  type SearchRequest,
} from './searchRequest'
import type { ClassEntry } from './classCatalog'

interface MatchQuery {
  base: string
  segmentBase: string
  compactBase: string
}

const toQuery = (base: string): MatchQuery => ({
  base,
  segmentBase: `-${base}`,
  compactBase: withoutDashes(base),
})

const compactScore = (name: string, compactBase: string) => {
  const forms = compactFormsOf(name)
  if (forms.whole.startsWith(compactBase)) return 4
  if (forms.segments.some(rest => rest.startsWith(compactBase))) return 5
  return Infinity
}

const matchScore = (name: string, query: MatchQuery) => {
  if (name === query.base) return 0
  if (name.startsWith(query.base)) return 1
  if (name.includes(query.segmentBase)) return 2
  if (name.includes(query.base)) return 3
  return compactScore(name, query.compactBase)
}

const bestMatch = (entry: ClassEntry, query: MatchQuery) =>
  Math.min(
    matchScore(entry.className, query),
    entry.alias ? matchScore(entry.alias, query) : Infinity
  )

const strictSearch = createNarrowedSearch()

export const findStrictMatches = (request: SearchRequest) => {
  const { catalog, base } = request
  const query = toQuery(base)
  const candidates: ClassEntry[] = []
  const matches: RankedEntry[] = []
  const entries = strictSearch.candidatesFor(
    catalog,
    base,
    searchableEntries(catalog)
  )
  for (const entry of entries) {
    const tier = bestMatch(entry, query)
    if (tier === Infinity) continue
    candidates.push(entry)
    if (isUsed(entry, request)) continue
    matches.push({
      entry,
      score: tier * 10 + SOURCE_ORDER[entry.source],
      quality: 0,
      query: base,
    })
  }
  strictSearch.remember(catalog, base, candidates)
  return matches
}
