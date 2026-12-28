import { browseClasses } from './browseClasses'
import {
  classFragmentAt,
  type ClassFragment,
  type TextRange,
} from './classFragment'
import { suggestClasses, type ClassSuggestion } from './suggestClasses'
import type { ClassCatalog } from './classCatalog'

export interface SuggestionRequest {
  text: string
  caret: number
  isExplicit: boolean
  limit: number
  catalog: ClassCatalog | null
}

export interface SuggestionResult {
  fragment: ClassFragment
  items: ClassSuggestion[]
  total: number
}

const variantOf = (fragment: string) =>
  fragment.slice(0, fragment.lastIndexOf(':') + 1)

export const classSuggestionsAt = (
  { text, caret, isExplicit, limit, catalog }: SuggestionRequest,
  range: TextRange
): SuggestionResult => {
  const fragment = classFragmentAt(text, caret, range)
  const variant = variantOf(fragment.text)
  const isBrowsing = isExplicit && fragment.text === variant
  const result = isBrowsing
    ? browseClasses(catalog, variant, limit)
    : suggestClasses(fragment.text, catalog, limit)
  return { fragment, ...result }
}
