import { useCallback, useEffect, useLayoutEffect, useRef } from 'react'
import { Popover } from '@ui/components/popover'
import { ClassSuggestionOption } from './ClassSuggestionOption'
import { useScrollThroughLock } from './_hooks/useScrollThroughLock'
import { matchSummary } from './_utils'
import type { ClassAutocomplete } from './_hooks/useClassAutocomplete'
import { classInputStyles as styles } from './styles'

interface ClassSuggestionsProps {
  autocomplete: ClassAutocomplete
  getElement: () => HTMLElement | null
}

const SCROLL_END_GAP = 24

const isNearEnd = (element: HTMLElement) =>
  element.scrollTop + element.clientHeight >=
  element.scrollHeight - SCROLL_END_GAP

const useActiveOptionInView = (autocomplete: ClassAutocomplete) => {
  const { isOpen, activeIndex, optionId } = autocomplete
  useEffect(() => {
    if (!isOpen) return
    document
      .getElementById(optionId(activeIndex))
      ?.scrollIntoView?.({ block: 'nearest' })
  }, [isOpen, activeIndex, optionId])
}

export const ClassSuggestions = ({
  autocomplete,
  getElement,
}: ClassSuggestionsProps) => {
  useActiveOptionInView(autocomplete)
  useScrollThroughLock(autocomplete.listId, autocomplete.isOpen)
  const acceptRef = useRef(autocomplete.accept)
  useLayoutEffect(() => {
    acceptRef.current = autocomplete.accept
  })
  const accept = useCallback((index: number) => acceptRef.current(index), [])
  const summaryId = `${autocomplete.listId}-summary`

  return (
    <Popover
      open={autocomplete.isOpen}
      onOpenChange={open => {
        if (!open) autocomplete.close()
      }}
      anchor={autocomplete.anchor as unknown as React.RefObject<HTMLElement>}
      side="bottom"
      align="start"
      sideOffset={4}
      padding="none"
      radius="md"
      onOpenAutoFocus={event => event.preventDefault()}
      onCloseAutoFocus={event => event.preventDefault()}
      onInteractOutside={event => {
        if (
          event.target instanceof Node &&
          getElement()?.contains(event.target)
        )
          event.preventDefault()
      }}
    >
      <div className={styles.panel}>
        {!autocomplete.hasSuggestions && (
          <p role="status" className={styles.noSuggestions}>
            No suggestions
          </p>
        )}
        {autocomplete.hasSuggestions && (
          <>
            <ul
              id={autocomplete.listId}
              role="listbox"
              aria-label="Class suggestions"
              aria-describedby={summaryId}
              className={styles.suggestions}
              onMouseDown={event => event.preventDefault()}
              onScroll={event => {
                if (autocomplete.hasMore && isNearEnd(event.currentTarget))
                  autocomplete.showMore()
              }}
            >
              {autocomplete.suggestions.map((suggestion, index) => {
                const optionId = autocomplete.optionId(index)
                return (
                  <ClassSuggestionOption
                    key={suggestion.value}
                    suggestion={suggestion}
                    index={index}
                    optionId={optionId}
                    isActive={index === autocomplete.activeIndex}
                    onAccept={accept}
                  />
                )
              })}
            </ul>
            <p id={summaryId} className={styles.summary}>
              {matchSummary(
                autocomplete.suggestions.length,
                autocomplete.total,
                autocomplete.isFuzzy ? autocomplete.query : undefined
              )}
            </p>
          </>
        )}
      </div>
    </Popover>
  )
}
