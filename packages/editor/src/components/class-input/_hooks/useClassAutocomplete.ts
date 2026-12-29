import {
  startTransition,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react'
import {
  MAX_SUGGESTIONS,
  SearchCancelled,
  classSuggestionsAt,
  isKnownClass,
  replaceFragment,
  type ClassCatalog,
  type ClassFragment,
  type ClassSuggestion,
  type SuggestionRequest,
  type SuggestionResult,
  type TextRange,
} from '@editor/components/class-input/_utils/classes'
import { useIsClassAutocompleteOn } from '@editor/contexts/class-autocomplete/ClassAutocompleteContext'
import { useClassCatalog } from './useClassCatalog'

type TextElement = HTMLInputElement | HTMLTextAreaElement

export interface AnchorRect {
  x: number
  y: number
  top: number
  left: number
  right: number
  bottom: number
  width: number
  height: number
  toJSON: () => unknown
}

interface UseClassAutocompleteOptions {
  value: string
  onChange: (value: string) => void
  getElement: () => TextElement | null
  rangeAt?: (value: string, caret: number) => TextRange | null
  suggestAt?: (request: SuggestionRequest) => SuggestionResult | null
  caretRect?: (element: TextElement, caret: number) => AnchorRect
}

interface AutocompleteState {
  suggestions: ClassSuggestion[]
  total: number
  isFuzzy: boolean
  fragment: ClassFragment | null
  activeIndex: number
  isExplicit: boolean
  limit: number
  isEmpty: boolean
  keepsWrittenClass: boolean
}

type RefreshTrigger = 'typing' | 'caret' | 'explicit' | 'more'

interface RefreshOptions {
  trigger?: RefreshTrigger
  isExplicit?: boolean
  skipCompleteClass?: boolean
  limit?: number
  activeIndex?: number
}

interface PendingCaret {
  value: string
  caret: number
}

interface ShownView {
  trigger: RefreshTrigger
  isExplicit: boolean
  limit: number
  activeIndex: number
  skipCompleteClass: boolean
}

const CLOSED: AutocompleteState = {
  suggestions: [],
  total: 0,
  isFuzzy: false,
  fragment: null,
  activeIndex: 0,
  isExplicit: false,
  limit: MAX_SUGGESTIONS,
  isEmpty: false,
  keepsWrittenClass: false,
}

export const toAnchorRect = (rect: {
  left: number
  top: number
  width: number
  height: number
}): AnchorRect => ({
  x: rect.left,
  y: rect.top,
  left: rect.left,
  top: rect.top,
  width: rect.width,
  height: rect.height,
  right: rect.left + rect.width,
  bottom: rect.top + rect.height,
  toJSON: () => rect,
})

const CARET_KEYS = new Set(['ArrowLeft', 'ArrowRight', 'Home', 'End'])

const LINE_KEYS = new Set(['ArrowUp', 'ArrowDown'])

const isShowing = (state: AutocompleteState) =>
  state.suggestions.length > 0 || state.isEmpty

const clampIndex = (index: number, total: number) =>
  Math.min(Math.max(index, 0), total - 1)

const isSuggestShortcut = (event: KeyboardEvent<TextElement>) =>
  event.key === ' ' && event.ctrlKey && !event.metaKey && !event.altKey

const wholeValue = (value: string): TextRange => ({
  start: 0,
  end: value.length,
})

const isCompleteClass = (
  result: SuggestionResult,
  catalog: ClassCatalog | null
) =>
  catalog !== null &&
  result.items[0]?.source !== 'key' &&
  isKnownClass(result.fragment.text, catalog)

const isStillAt = (
  element: TextElement | null,
  { text, caret }: SuggestionRequest
) =>
  element !== null &&
  element.ownerDocument.activeElement === element &&
  element.value === text &&
  element.selectionStart === caret &&
  element.selectionEnd === caret

const ignoreCancelled = (error: unknown) => {
  if (!(error instanceof SearchCancelled)) throw error
}

const acceptedText = (
  value: string,
  fragment: ClassFragment,
  suggestion: ClassSuggestion
) => {
  const insert = suggestion.insert
  const result = replaceFragment(
    value,
    fragment,
    insert?.text ?? suggestion.value
  )
  return insert ? { ...result, caret: fragment.start + insert.caret } : result
}

export const useClassAutocomplete = ({
  value,
  onChange,
  getElement,
  rangeAt,
  suggestAt,
  caretRect,
}: UseClassAutocompleteOptions) => {
  const listId = useId()
  const catalog = useClassCatalog()
  const isEnabled = useIsClassAutocompleteOn()
  const [state, setState] = useState<AutocompleteState>(CLOSED)
  const stateRef = useRef(state)
  const pendingCaret = useRef<PendingCaret | null>(null)
  const acceptedValue = useRef<string | null>(null)
  const search = useRef<AbortController | null>(null)
  const latestFragment = useRef<ClassFragment | null>(null)
  const hasSuggestions = state.suggestions.length > 0
  const isOpen = isShowing(state)
  stateRef.current = state

  const cancelSearch = useCallback(() => {
    search.current?.abort()
    search.current = null
  }, [])

  const close = useCallback(() => {
    cancelSearch()
    latestFragment.current = null
    setState(CLOSED)
  }, [cancelSearch])

  const suggestionsFor = useCallback(
    (request: SuggestionRequest) => {
      if (suggestAt) return suggestAt(request)
      const range = rangeAt
        ? rangeAt(request.text, request.caret)
        : wholeValue(request.text)
      return range ? classSuggestionsAt(request, range) : null
    },
    [suggestAt, rangeAt]
  )

  const showNothing = useCallback(
    (fragment: ClassFragment, view: ShownView) => {
      const current = stateRef.current
      const isInWord = fragment.text !== ''
      if (!isInWord && view.trigger !== 'explicit') return close()
      latestFragment.current = fragment
      if (view.trigger === 'typing' && current.suggestions.length > 0) return
      if (view.trigger !== 'explicit' && !isShowing(current)) return close()
      setState({
        ...CLOSED,
        fragment,
        isExplicit: view.isExplicit,
        isEmpty: true,
      })
    },
    [close]
  )

  const show = useCallback(
    (result: SuggestionResult | null, view: ShownView) => {
      if (!result) return close()
      if (view.skipCompleteClass && isCompleteClass(result, catalog))
        return close()
      const keepsWrittenClass =
        view.trigger === 'more'
          ? stateRef.current.keepsWrittenClass
          : view.trigger === 'typing'
      const suggestions = result.items.filter(
        suggestion =>
          keepsWrittenClass || suggestion.value !== result.fragment.text
      )
      if (!suggestions.length) return showNothing(result.fragment, view)
      const next: AutocompleteState = {
        suggestions,
        total: result.total - (result.items.length - suggestions.length),
        isFuzzy: Boolean(result.isFuzzy),
        fragment: result.fragment,
        activeIndex: Math.min(view.activeIndex, suggestions.length - 1),
        isExplicit: view.isExplicit,
        limit: view.limit,
        isEmpty: false,
        keepsWrittenClass,
      }
      latestFragment.current = result.fragment
      startTransition(() => setState(next))
    },
    [close, catalog, showNothing]
  )

  const showLater = useCallback(
    (result: SuggestionResult, request: SuggestionRequest, view: ShownView) => {
      const later = result.closeMatchesLater
      if (!later) return
      const controller = new AbortController()
      search.current = controller
      latestFragment.current = result.fragment
      later(controller.signal)
        .then(found => {
          if (search.current !== controller) return
          search.current = null
          if (!isStillAt(getElement(), request)) return close()
          show(found, view)
        })
        .catch(ignoreCancelled)
    },
    [getElement, close, show]
  )

  const refresh = useCallback(
    (options: RefreshOptions = {}) => {
      cancelSearch()
      const element = getElement()
      if (!isEnabled) return close()
      if (!element || element.ownerDocument.activeElement !== element)
        return close()
      const caret = element.selectionStart ?? 0
      if (element.selectionEnd !== caret) return close()
      const isExplicit = options.isExplicit ?? stateRef.current.isExplicit
      const request: SuggestionRequest = {
        text: element.value,
        caret,
        isExplicit,
        limit: options.limit ?? MAX_SUGGESTIONS,
        catalog,
        defersCloseMatches: true,
      }
      const view: ShownView = {
        trigger: options.trigger ?? 'typing',
        isExplicit,
        limit: request.limit,
        activeIndex: options.activeIndex ?? 0,
        skipCompleteClass: Boolean(options.skipCompleteClass),
      }
      const result = suggestionsFor(request)
      if (result?.closeMatchesLater) return showLater(result, request, view)
      show(result, view)
    },
    [
      getElement,
      close,
      cancelSearch,
      suggestionsFor,
      catalog,
      isEnabled,
      show,
      showLater,
    ]
  )

  useLayoutEffect(() => {
    const pending = pendingCaret.current
    const element = getElement()
    pendingCaret.current = null
    if (!pending || !element || pending.value !== value) return
    element.setSelectionRange(pending.caret, pending.caret)
  }, [value, getElement])

  const refreshRef = useRef(refresh)
  refreshRef.current = refresh

  useEffect(() => {
    if (!isEnabled) close()
  }, [isEnabled, close])

  useEffect(() => cancelSearch, [cancelSearch])

  const previousValue = useRef(value)

  useEffect(() => {
    const isDeletion = value.length < previousValue.current.length
    previousValue.current = value
    if (value === acceptedValue.current) return
    acceptedValue.current = null
    const wasOpen = isShowing(stateRef.current)
    refreshRef.current({ skipCompleteClass: isDeletion && !wasOpen })
  }, [value, catalog])

  useEffect(() => {
    if (!isOpen) return
    const element = getElement()
    const view = element?.ownerDocument.defaultView
    if (!element || !view) return
    const closeOnEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key !== 'Escape' || event.target !== element) return
      event.preventDefault()
      event.stopPropagation()
      close()
    }
    view.addEventListener('keydown', closeOnEscape, true)
    return () => view.removeEventListener('keydown', closeOnEscape, true)
  }, [isOpen, getElement, close])

  const accept = (index: number) => {
    const suggestion = state.suggestions[index]
    const fragment = latestFragment.current ?? state.fragment
    if (!suggestion || !fragment) return
    const result = acceptedText(value, fragment, suggestion)
    close()
    if (result.value === value) {
      getElement()?.setSelectionRange(result.caret, result.caret)
      return
    }
    pendingCaret.current = result
    acceptedValue.current = result.value
    onChange(result.value)
  }

  const hasMore = state.suggestions.length < state.total

  const showMore = (activeIndex = state.activeIndex) => {
    if (!hasMore) return
    refresh({
      trigger: 'more',
      isExplicit: state.isExplicit,
      limit: state.limit + MAX_SUGGESTIONS,
      activeIndex,
    })
  }

  const move = (step: number) => {
    const isPastEnd =
      step > 0 && state.activeIndex === state.suggestions.length - 1
    if (isPastEnd && hasMore) return showMore(state.activeIndex + 1)
    setState(current => ({
      ...current,
      activeIndex: clampIndex(
        current.activeIndex + step,
        current.suggestions.length
      ),
    }))
  }

  const closeOnEscape = (event: KeyboardEvent<TextElement>) => {
    if (event.key !== 'Escape') return false
    event.preventDefault()
    close()
    return true
  }

  const onKeyDown = (event: KeyboardEvent<TextElement>) => {
    if (isEnabled && isSuggestShortcut(event)) {
      event.preventDefault()
      refresh({ trigger: 'explicit', isExplicit: true })
      return true
    }
    if (!isOpen) return false
    if (!hasSuggestions) return closeOnEscape(event)
    const handlers: Record<string, () => void> = {
      ArrowDown: () => move(1),
      ArrowUp: () => move(-1),
      Enter: () => accept(state.activeIndex),
      Tab: () => accept(state.activeIndex),
      Escape: close,
    }
    const handler = handlers[event.key]
    if (!handler) return false
    event.preventDefault()
    handler()
    return true
  }

  const followCaret = () => {
    if (isOpen) refresh({ trigger: 'caret' })
  }

  const onKeyUp = (event: KeyboardEvent<TextElement>) => {
    const movesCaret =
      CARET_KEYS.has(event.key) || (!hasSuggestions && LINE_KEYS.has(event.key))
    if (movesCaret) followCaret()
  }

  const anchor = useMemo(
    () => ({
      current: {
        getBoundingClientRect: (): AnchorRect => {
          const element = getElement()
          if (!element)
            return toAnchorRect({ left: 0, top: 0, width: 0, height: 0 })
          if (caretRect) return caretRect(element, element.selectionStart ?? 0)
          return toAnchorRect(element.getBoundingClientRect())
        },
      },
    }),
    [getElement, caretRect]
  )

  const optionId = useCallback(
    (index: number) => `${listId}-option-${index}`,
    [listId]
  )

  return {
    listId,
    isOpen,
    hasSuggestions,
    suggestions: state.suggestions,
    total: state.total,
    isFuzzy: state.isFuzzy,
    query: state.fragment?.text ?? '',
    isEnabled,
    hasMore,
    activeIndex: state.activeIndex,
    anchor,
    optionId,
    accept,
    close,
    refresh,
    followCaret,
    showMore,
    onKeyDown,
    onKeyUp,
    ariaProps: {
      'aria-autocomplete': 'list' as const,
      'aria-controls': hasSuggestions ? listId : undefined,
      'aria-activedescendant': hasSuggestions
        ? optionId(state.activeIndex)
        : undefined,
      'aria-keyshortcuts': 'Control+Space',
    },
  }
}

export type ClassAutocomplete = ReturnType<typeof useClassAutocomplete>
