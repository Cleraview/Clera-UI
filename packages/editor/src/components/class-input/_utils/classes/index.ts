export {
  loadClassCatalog,
  readClassCatalog,
  toClassCatalog,
  type ClassCatalog,
  type ClassEntry,
  type ClassKind,
  type ClassSource,
  type RawClassCatalog,
} from './classCatalog'
export {
  classFragmentAt,
  replaceFragment,
  type ClassFragment,
  type TextRange,
} from './classFragment'
export { holdsClasses, isClassProp } from './classTargets'
export { stringValueAt, type StringContext } from './stringContext'
export {
  MAX_SUGGESTIONS,
  suggestClasses,
  type ClassSuggestion,
  type ClassSuggestions,
  type SuggestOptions,
  type SuggestionInsert,
} from './suggestClasses'
export { browseClasses } from './browseClasses'
export {
  classSuggestionsAt,
  type SuggestionRequest,
  type SuggestionResult,
} from './classSuggestionsAt'
export { usedClasses } from './usedClasses'
export { compactFormsOf, withoutDashes } from './compactName'
export {
  MIN_FUZZY_LENGTH,
  fuzzyMatch,
  isSubsequence,
  subsequencePositions,
  type FuzzyMatch,
} from './fuzzyMatch'
export { matchPositions, valuePositions } from './matchPositions'
export { createNarrowedSearch } from './narrowedSearch'
export {
  closeMatchSteps,
  findCloseMatches,
  needsCloseMatches,
} from './closeMatches'
export {
  PAUSE_EVERY,
  SLICE_BUDGET_MS,
  SearchCancelled,
  runInSlices,
  runToEnd,
  type SearchSteps,
} from './searchSteps'
export { findStrictMatches } from './strictMatches'
export {
  SOURCE_ORDER,
  isUsed,
  searchableEntries,
  type RankedEntry,
  type SearchRequest,
} from './searchRequest'
export { checkClassName, checkClassToken } from './checkClassName'
export { classNameErrors, classNameSchema } from './classNameSchema'
export {
  classTokenParts,
  unknownClasses,
  type ClassTokenPart,
  type ClassTokenStatus,
} from './classTokens'
export { isKnownClass } from './knownClass'
