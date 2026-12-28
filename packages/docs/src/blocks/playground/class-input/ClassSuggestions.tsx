import { useEffect } from 'react'
import { Badge } from '@ui/components/badge'
import { Popover } from '@ui/components/popover'
import { ClassSwatch } from './ClassSwatch'
import { cn } from '@ui/utils/tailwind'
import { SOURCE_BADGES, SOURCE_LABELS, matchSummary } from './_utils'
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
            const isActive = index === autocomplete.activeIndex
            const optionId = autocomplete.optionId(index)
            return (
              <li
                key={suggestion.value}
                id={optionId}
                role="option"
                aria-selected={isActive}
                aria-label={suggestion.value}
                aria-describedby={`${optionId}-meta`}
                className={cn(
                  styles.suggestion,
                  isActive && styles.suggestionActive
                )}
                onMouseDown={event => event.preventDefault()}
                onClick={() => autocomplete.accept(index)}
              >
                <ClassSwatch suggestion={suggestion} />
                <span className={styles.suggestionBody}>
                  <span className={styles.suggestionName}>
                    {suggestion.value}
                  </span>
                  {suggestion.detail ? (
                    <span
                      className={cn(
                        styles.suggestionDetail,
                        isActive && styles.suggestionDetailActive
                      )}
                    >
                      {suggestion.detail}
                    </span>
                  ) : null}
                </span>
                <span id={`${optionId}-meta`} className={styles.suggestionMeta}>
                  <Badge
                    size="xs"
                    variant={SOURCE_BADGES[suggestion.source]}
                    className={styles.sourceBadge}
                  >
                    {SOURCE_LABELS[suggestion.source]}
                  </Badge>
                  {suggestion.detail ? (
                    <span className="sr-only">{suggestion.detail}</span>
                  ) : null}
                </span>
              </li>
            )
          })}
        </ul>
        <p id={summaryId} className={styles.summary}>
          {matchSummary(autocomplete.suggestions.length, autocomplete.total)}
        </p>
      </div>
    </Popover>
  )
}
