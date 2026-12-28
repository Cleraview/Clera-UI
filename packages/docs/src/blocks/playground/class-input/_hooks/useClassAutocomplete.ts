import {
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
  classSuggestionsAt,
  replaceFragment,
  type ClassFragment,
  type ClassSuggestion,
  type SuggestionRequest,
  type SuggestionResult,
  type TextRange,
} from '@/blocks/playground/class-input/_utils/classes'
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
  fragment: ClassFragment | null
  activeIndex: number
  isExplicit: boolean
  limit: number
}

interface RefreshOptions {
  isExplicit?: boolean
  limit?: number
  activeIndex?: number
}

const CLOSED: AutocompleteState = {
  suggestions: [],
  total: 0,
  fragment: null,
  activeIndex: 0,
  isExplicit: false,
  limit: MAX_SUGGESTIONS,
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

const wrapIndex = (index: number, total: number) => (index + total) % total

const isSuggestShortcut = (event: KeyboardEvent<TextElement>) =>
  event.key === ' ' && event.ctrlKey && !event.metaKey && !event.altKey

const wholeValue = (value: string): TextRange => ({
  start: 0,
  end: value.length,
})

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
  const [state, setState] = useState<AutocompleteState>(CLOSED)
  const stateRef = useRef(state)
  const pendingCaret = useRef<number | null>(null)
  const skipRefresh = useRef(false)
  const isOpen = state.suggestions.length > 0
  stateRef.current = state

  const close = useCallback(() => setState(CLOSED), [])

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

  const refresh = useCallback(
    (options: RefreshOptions = {}) => {
      const element = getElement()
      if (!element || element.ownerDocument.activeElement !== element)
        return close()
      const caret = element.selectionStart ?? 0
      if (element.selectionEnd !== caret) return close()
      const current = stateRef.current
      const isExplicit = options.isExplicit ?? current.isExplicit
      const limit = options.limit ?? MAX_SUGGESTIONS
      const result = suggestionsFor({
        text: element.value,
        caret,
        isExplicit,
        limit,
        catalog,
      })
      if (!result) return close()
      const suggestions = result.items.filter(
        suggestion => isExplicit || suggestion.value !== result.fragment.text
      )
      if (!suggestions.length) return close()
      setState({
        suggestions,
        total: result.total - (result.items.length - suggestions.length),
        fragment: result.fragment,
        activeIndex: Math.min(options.activeIndex ?? 0, suggestions.length - 1),
        isExplicit,
        limit,
      })
    },
    [getElement, close, suggestionsFor, catalog]
  )

  useLayoutEffect(() => {
    const element = getElement()
    if (pendingCaret.current === null || !element) return
    element.setSelectionRange(pendingCaret.current, pendingCaret.current)
    pendingCaret.current = null
  }, [value, getElement])

  useEffect(() => {
    if (skipRefresh.current) {
      skipRefresh.current = false
      return
    }
    refresh()
  }, [value, refresh])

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
    if (!suggestion || !state.fragment) return
    const result = acceptedText(value, state.fragment, suggestion)
    pendingCaret.current = result.caret
    skipRefresh.current = true
    close()
    onChange(result.value)
  }

  const hasMore = state.suggestions.length < state.total

  const showMore = (activeIndex = state.activeIndex) => {
    if (!hasMore) return
    refresh({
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
      activeIndex: wrapIndex(
        current.activeIndex + step,
        current.suggestions.length
      ),
    }))
  }

  const onKeyDown = (event: KeyboardEvent<TextElement>) => {
    if (isSuggestShortcut(event)) {
      event.preventDefault()
      refresh({ isExplicit: true })
      return true
    }
    if (!isOpen) return false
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

  const onKeyUp = (event: KeyboardEvent<TextElement>) => {
    if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key))
      refresh()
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
    suggestions: state.suggestions,
    total: state.total,
    hasMore,
    activeIndex: state.activeIndex,
    anchor,
    optionId,
    accept,
    close,
    refresh,
    showMore,
    onKeyDown,
    onKeyUp,
    ariaProps: {
      'aria-autocomplete': 'list' as const,
      'aria-controls': isOpen ? listId : undefined,
      'aria-activedescendant': isOpen ? optionId(state.activeIndex) : undefined,
      'aria-keyshortcuts': 'Control+Space',
    },
  }
}

export type ClassAutocomplete = ReturnType<typeof useClassAutocomplete>
