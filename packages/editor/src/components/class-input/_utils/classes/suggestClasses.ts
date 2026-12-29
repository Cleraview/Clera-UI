import { closeMatchSteps, needsCloseMatches } from './closeMatches'
import { valuePositions } from './matchPositions'
import { runInSlices, runToEnd } from './searchSteps'
import { findStrictMatches } from './strictMatches'
import type { ClassCatalog, ClassEntry } from './classCatalog'
import type { RankedEntry, SearchRequest } from './searchRequest'

export interface SuggestionInsert {
  text: string
  caret: number
}

export interface ClassSuggestion extends ClassEntry {
  value: string
  insert?: SuggestionInsert
  matchedIndexes?: number[]
}

export interface ClassSuggestions {
  items: ClassSuggestion[]
  total: number
  isFuzzy?: boolean
  closeMatchesLater?: (signal: AbortSignal) => Promise<ClassSuggestions>
}

export interface SuggestOptions {
  defersCloseMatches?: boolean
}

export const MAX_SUGGESTIONS = 40

const EMPTY: ClassSuggestions = { items: [], total: 0 }

const splitVariant = (fragment: string) => {
  const cut = fragment.lastIndexOf(':')
  return {
    variant: fragment.slice(0, cut + 1),
    base: fragment.slice(cut + 1),
  }
}

const byRank = (left: RankedEntry, right: RankedEntry) =>
  left.score - right.score ||
  right.quality - left.quality ||
  left.entry.className.length - right.entry.className.length ||
  left.entry.className.localeCompare(right.entry.className)

const balance = (matches: RankedEntry[], limit: number) => {
  const tokens = matches.filter(({ entry }) => entry.source === 'token')
  const others = matches.filter(({ entry }) => entry.source !== 'token')
  const tokenCount = Math.min(
    tokens.length,
    Math.max(limit / 2, limit - others.length)
  )
  return [
    ...tokens.slice(0, tokenCount),
    ...others.slice(0, limit - tokenCount),
  ].sort(byRank)
}

const toSuggestion = (
  { entry, query }: RankedEntry,
  { variant }: SearchRequest
): ClassSuggestion => ({
  ...entry,
  value: `${variant}${entry.className}`,
  matchedIndexes: valuePositions(variant, entry.className, query),
})

const toSuggestions = (
  matches: RankedEntry[],
  request: SearchRequest,
  limit: number,
  isClose: boolean
): ClassSuggestions => {
  matches.sort(byRank)
  return {
    total: matches.length,
    isFuzzy: isClose && matches.length > 0,
    items: balance(matches, limit).map(match => toSuggestion(match, request)),
  }
}

const deferredCloseMatches = (
  request: SearchRequest,
  limit: number
): ClassSuggestions => ({
  ...EMPTY,
  closeMatchesLater: async signal =>
    toSuggestions(
      await runInSlices(closeMatchSteps(request), signal),
      request,
      limit,
      true
    ),
})

export const suggestClasses = (
  fragment: string,
  catalog: ClassCatalog | null,
  limit = MAX_SUGGESTIONS,
  used: ReadonlySet<string> = new Set(),
  { defersCloseMatches = false }: SuggestOptions = {}
): ClassSuggestions => {
  const { variant, base } = splitVariant(fragment.toLowerCase())
  if (!base || !catalog) return EMPTY
  const request = { catalog, variant, base, used }
  const strictMatches = findStrictMatches(request)
  if (strictMatches.length > 0)
    return toSuggestions(strictMatches, request, limit, false)
  if (defersCloseMatches && needsCloseMatches(request))
    return deferredCloseMatches(request, limit)
  return toSuggestions(runToEnd(closeMatchSteps(request)), request, limit, true)
}
