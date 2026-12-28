import type { ClassCatalog, ClassEntry, ClassSource } from './classCatalog'

export interface SuggestionInsert {
  text: string
  caret: number
}

export interface ClassSuggestion extends ClassEntry {
  value: string
  insert?: SuggestionInsert
}

export interface ClassSuggestions {
  items: ClassSuggestion[]
  total: number
}

export const MAX_SUGGESTIONS = 40

const SOURCE_ORDER: Record<ClassSource, number> = {
  token: 0,
  variant: 1,
  tailwind: 2,
  custom: 3,
  plugin: 4,
  key: 5,
}

const EMPTY: ClassSuggestions = { items: [], total: 0 }

const splitVariant = (fragment: string) => {
  const cut = fragment.lastIndexOf(':')
  return {
    variant: fragment.slice(0, cut + 1),
    base: fragment.slice(cut + 1),
  }
}

const matchScore = (name: string, base: string) => {
  if (name === base) return 0
  if (name.startsWith(base)) return 1
  if (name.includes(`-${base}`)) return 2
  if (name.includes(base)) return 3
  return Infinity
}

const bestMatch = (entry: ClassEntry, base: string) =>
  Math.min(
    matchScore(entry.className, base),
    entry.alias ? matchScore(entry.alias, base) : Infinity
  )

const rank = (entry: ClassEntry, base: string) =>
  bestMatch(entry, base) * 10 + SOURCE_ORDER[entry.source]

interface RankedEntry {
  entry: ClassEntry
  score: number
}

const byRank = (left: RankedEntry, right: RankedEntry) =>
  left.score - right.score ||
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

export const suggestClasses = (
  fragment: string,
  catalog: ClassCatalog | null,
  limit = MAX_SUGGESTIONS
): ClassSuggestions => {
  const { variant, base } = splitVariant(fragment)
  if (!base || !catalog) return EMPTY
  const matches = [...catalog.classes, ...catalog.variants]
    .map(entry => ({ entry, score: rank(entry, base) }))
    .filter(({ score }) => score !== Infinity)
    .sort(byRank)
  return {
    total: matches.length,
    items: balance(matches, limit).map(({ entry }) => ({
      ...entry,
      value: `${variant}${entry.className}`,
    })),
  }
}
