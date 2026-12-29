import { MIN_FUZZY_LENGTH, fuzzyMatch, isSubsequence } from './fuzzyMatch'
import { createNarrowedSearch } from './narrowedSearch'
import { PAUSE_EVERY, runToEnd, type SearchSteps } from './searchSteps'
import {
  SOURCE_ORDER,
  isUsed,
  searchableEntries,
  type RankedEntry,
  type SearchRequest,
} from './searchRequest'
import type { ClassEntry } from './classCatalog'

const CLOSE_TIER = 60
const MIN_TYPO_LENGTH = 4
const TYPO_PENALTY = 3
const STRONG_SCORE_PER_LETTER = 3

const fuzzySearch = createNarrowedSearch()

const isCandidate = (entry: ClassEntry, query: string) =>
  isSubsequence(entry.className, query) ||
  (entry.alias !== undefined && isSubsequence(entry.alias, query))

const bestScore = (entry: ClassEntry, query: string) =>
  Math.max(
    fuzzyMatch(entry.className, query)?.score ?? -Infinity,
    entry.alias
      ? (fuzzyMatch(entry.alias, query)?.score ?? -Infinity)
      : -Infinity
  )

const toCloseMatch = (
  entry: ClassEntry,
  query: string,
  score: number
): RankedEntry => ({
  entry,
  score: CLOSE_TIER,
  quality: score * 10 - SOURCE_ORDER[entry.source],
  query,
})

function* fuzzyMatchSteps(request: SearchRequest): SearchSteps<RankedEntry[]> {
  const { catalog, base } = request
  const candidates: ClassEntry[] = []
  const matches: RankedEntry[] = []
  const entries = fuzzySearch.candidatesFor(
    catalog,
    base,
    searchableEntries(catalog)
  )
  for (const [index, entry] of entries.entries()) {
    if (index % PAUSE_EVERY === 0) yield
    if (!isCandidate(entry, base)) continue
    candidates.push(entry)
    const score = bestScore(entry, base)
    if (score === -Infinity || isUsed(entry, request)) continue
    matches.push(toCloseMatch(entry, base, score))
  }
  fuzzySearch.remember(catalog, base, candidates)
  return matches
}

const withOneLetterRemoved = (base: string) => [
  ...new Set(
    [...base].map(
      (_letter, index) => base.slice(0, index) + base.slice(index + 1)
    )
  ),
]

function* typoMatchSteps(request: SearchRequest): SearchSteps<RankedEntry[]> {
  const matches: RankedEntry[] = []
  const entries = searchableEntries(request.catalog)
  for (const query of withOneLetterRemoved(request.base))
    for (const [index, entry] of entries.entries()) {
      if (index % PAUSE_EVERY === 0) yield
      if (isUsed(entry, request) || !isCandidate(entry, query)) continue
      const score = bestScore(entry, query)
      if (score === -Infinity) continue
      matches.push(toCloseMatch(entry, query, score - TYPO_PENALTY))
    }
  return matches
}

const hasStrongMatch = (matches: RankedEntry[], base: string) => {
  const strongQuality = base.length * STRONG_SCORE_PER_LETTER * 10
  return matches.some(match => match.quality >= strongQuality)
}

const bestPerEntry = (matches: RankedEntry[]) => {
  const best = new Map<ClassEntry, RankedEntry>()
  for (const match of matches) {
    const current = best.get(match.entry)
    if (!current || match.quality > current.quality)
      best.set(match.entry, match)
  }
  return [...best.values()]
}

export const needsCloseMatches = (request: SearchRequest) =>
  request.base.length >= MIN_FUZZY_LENGTH

export function* closeMatchSteps(
  request: SearchRequest
): SearchSteps<RankedEntry[]> {
  if (!needsCloseMatches(request)) return []
  const fuzzyMatches = yield* fuzzyMatchSteps(request)
  const needsTypos =
    request.base.length >= MIN_TYPO_LENGTH &&
    !hasStrongMatch(fuzzyMatches, request.base)
  if (!needsTypos) return fuzzyMatches
  const typoMatches = yield* typoMatchSteps(request)
  return bestPerEntry([...fuzzyMatches, ...typoMatches])
}

export const findCloseMatches = (request: SearchRequest) =>
  runToEnd(closeMatchSteps(request))
