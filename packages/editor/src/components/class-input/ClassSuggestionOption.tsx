import { memo } from 'react'
import { Badge } from '@ui/components/badge'
import { ClassSwatch } from './ClassSwatch'
import { cn } from '@ui/utils/tailwind'
import { SOURCE_BADGES, SOURCE_LABELS, highlightParts } from './_utils'
import type { ClassSuggestion } from './_utils/classes'
import { classInputStyles as styles } from './styles'

interface ClassSuggestionOptionProps {
  suggestion: ClassSuggestion
  index: number
  optionId: string
  isActive: boolean
  onAccept: (index: number) => void
}

const OPTION_CLASS = {
  idle: cn(styles.suggestion),
  active: cn(styles.suggestion, styles.suggestionActive),
}

const DETAIL_CLASS = {
  idle: cn(styles.suggestionDetail),
  active: cn(styles.suggestionDetail, styles.suggestionDetailActive),
}

const lookOf = (isActive: boolean) => (isActive ? 'active' : 'idle')

const ClassSuggestionOptionView = ({
  suggestion,
  index,
  optionId,
  isActive,
  onAccept,
}: ClassSuggestionOptionProps) => (
  <li
    id={optionId}
    role="option"
    aria-selected={isActive}
    aria-label={suggestion.value}
    aria-describedby={`${optionId}-meta`}
    className={OPTION_CLASS[lookOf(isActive)]}
    onMouseDown={event => event.preventDefault()}
    onClick={() => onAccept(index)}
  >
    <ClassSwatch suggestion={suggestion} />
    <span className={styles.suggestionBody}>
      <span className={styles.suggestionName}>
        {highlightParts(suggestion.value, suggestion.matchedIndexes).map(
          (part, partIndex) =>
            part.isMatch ? (
              <b key={partIndex} className={styles.suggestionMatch}>
                {part.text}
              </b>
            ) : (
              <span key={partIndex}>{part.text}</span>
            )
        )}
      </span>
      {suggestion.detail ? (
        <span className={DETAIL_CLASS[lookOf(isActive)]}>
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

const sameIndexes = (
  previous: readonly number[] = [],
  next: readonly number[] = []
) =>
  previous.length === next.length &&
  previous.every((position, index) => position === next[index])

const isSameOption = (
  previous: ClassSuggestionOptionProps,
  next: ClassSuggestionOptionProps
) =>
  previous.suggestion.value === next.suggestion.value &&
  previous.suggestion.className === next.suggestion.className &&
  sameIndexes(
    previous.suggestion.matchedIndexes,
    next.suggestion.matchedIndexes
  ) &&
  previous.index === next.index &&
  previous.optionId === next.optionId &&
  previous.isActive === next.isActive &&
  previous.onAccept === next.onAccept

export const ClassSuggestionOption = memo(
  ClassSuggestionOptionView,
  isSameOption
)
