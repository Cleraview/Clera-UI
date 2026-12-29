import { matchPositions } from '@/blocks/playground/class-input/_utils/classes'
import type {
  ClassSuggestion,
  SuggestionInsert,
  SuggestionResult,
} from '@/blocks/playground/class-input/_utils/classes'
import { JSON_TYPE_LABELS, type JsonKeyCursor, type JsonType } from './json'
import type { KeyOption } from './keyOptionsAt'

const EMPTY_VALUES: Partial<Record<JsonType, string>> = {
  string: '""',
  array: '[]',
  object: '{}',
}

const snippetFor = ({ key, types }: KeyOption): SuggestionInsert => {
  const head = `"${key}": `
  const empty = types.length === 1 ? EMPTY_VALUES[types[0]] : undefined
  if (!empty) return { text: head, caret: head.length }
  return { text: `${head}${empty}`, caret: head.length + 1 }
}

const matchRank = (key: string, typed: string) => {
  const name = key.toLowerCase()
  if (name.startsWith(typed)) return 0
  if (name.includes(typed)) return 1
  return Infinity
}

const toSuggestion = (
  option: KeyOption,
  insertsKeyOnly: boolean,
  typed: string
): ClassSuggestion => ({
  className: option.key,
  value: option.key,
  matchedIndexes: typed ? matchPositions(option.key.toLowerCase(), typed) : [],
  kind: 'key',
  source: 'key',
  detail: option.types.map(type => JSON_TYPE_LABELS[type]).join(' or '),
  insert: insertsKeyOnly
    ? { text: option.key, caret: option.key.length }
    : snippetFor(option),
})

export interface KeySurroundings {
  hasValue: boolean
  hasClosingQuote: boolean
}

const NO_SURROUNDINGS: KeySurroundings = {
  hasValue: false,
  hasClosingQuote: false,
}

const replacedRange = (
  cursor: JsonKeyCursor,
  { hasValue, hasClosingQuote }: KeySurroundings
) => {
  if (!cursor.isQuoted || hasValue)
    return { start: cursor.start, end: cursor.end }
  return {
    start: cursor.start - 1,
    end: cursor.end + (hasClosingQuote ? 1 : 0),
  }
}

export const keySurroundings = (
  text: string,
  cursor: JsonKeyCursor
): KeySurroundings => {
  const hasClosingQuote = cursor.isQuoted && text[cursor.end] === '"'
  const after = text.slice(cursor.end + (hasClosingQuote ? 1 : 0))
  return { hasValue: /^\s*:/.test(after), hasClosingQuote }
}

export const keySuggestions = (
  cursor: JsonKeyCursor,
  options: KeyOption[],
  limit: number,
  surroundings: KeySurroundings = NO_SURROUNDINGS
): SuggestionResult => {
  const insertsKeyOnly = cursor.isQuoted && surroundings.hasValue
  const typed = cursor.typed.toLowerCase()
  const matches = options
    .map(option => ({ option, rank: matchRank(option.key, typed) }))
    .filter(({ rank }) => rank !== Infinity)
    .sort(
      (left, right) =>
        left.rank - right.rank ||
        left.option.key.localeCompare(right.option.key)
    )
  return {
    fragment: { ...replacedRange(cursor, surroundings), text: cursor.typed },
    total: matches.length,
    items: matches
      .slice(0, limit)
      .map(({ option }) => toSuggestion(option, insertsKeyOnly, typed)),
  }
}
