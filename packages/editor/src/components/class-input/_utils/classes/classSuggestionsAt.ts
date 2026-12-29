import { browseClasses } from './browseClasses'
import {
  classFragmentAt,
  type ClassFragment,
  type TextRange,
} from './classFragment'
import {
  suggestClasses,
  type ClassSuggestion,
  type ClassSuggestions,
} from './suggestClasses'
import { usedClasses } from './usedClasses'
import type { ClassCatalog } from './classCatalog'

export interface SuggestionRequest {
  text: string
  caret: number
  isExplicit: boolean
  limit: number
  catalog: ClassCatalog | null
  defersCloseMatches?: boolean
}

export interface SuggestionResult {
  fragment: ClassFragment
  items: ClassSuggestion[]
  total: number
  isFuzzy?: boolean
  closeMatchesLater?: (signal: AbortSignal) => Promise<SuggestionResult>
}

const variantOf = (fragment: string) =>
  fragment.slice(0, fragment.lastIndexOf(':') + 1)

const withFragment = (
  fragment: ClassFragment,
  { closeMatchesLater, ...result }: ClassSuggestions
): SuggestionResult => ({
  fragment,
  ...result,
  ...(closeMatchesLater && {
    closeMatchesLater: async (signal: AbortSignal) =>
      withFragment(fragment, await closeMatchesLater(signal)),
  }),
})

export const classSuggestionsAt = (
  {
    text,
    caret,
    isExplicit,
    limit,
    catalog,
    defersCloseMatches,
  }: SuggestionRequest,
  range: TextRange
): SuggestionResult => {
  const fragment = classFragmentAt(text, caret, range)
  const variant = variantOf(fragment.text)
  const used = usedClasses(text, range, fragment)
  const isBrowsing = isExplicit && fragment.text === variant
  const result = isBrowsing
    ? browseClasses(catalog, variant, limit, used)
    : suggestClasses(fragment.text, catalog, limit, used, {
        defersCloseMatches,
      })
  return withFragment(fragment, result)
}
