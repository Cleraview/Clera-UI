'use client'

import { Dropdown, type DropdownItemDef } from '@/components/dropdown-menu'
import { styles } from './styles'

export interface BubbleReaction {
  emoji: React.ReactNode
  count?: number
  selected?: boolean
  label?: string
}

export type BubbleReactionsLayout = 'chips' | 'summary'

export interface BubbleReactionsOverflowContext {
  hidden: BubbleReaction[]
  reactions: BubbleReaction[]
}

export interface BubbleReactionsProps {
  reactions: BubbleReaction[]
  side: 'start' | 'end'
  overlap: boolean
  layout?: BubbleReactionsLayout
  max?: number
  label?: string
  overflowLabel?: (count: number) => string
  onReactionClick?: (reaction: BubbleReaction, index: number) => void
  renderOverflow?: (
    trigger: React.ReactElement,
    context: BubbleReactionsOverflowContext
  ) => React.ReactNode
}

const SUMMARY_EMOJI = 3

const compact = new Intl.NumberFormat('en', {
  notation: 'compact',
  maximumFractionDigits: 1,
})

export const formatReactionCount = (count: number) => compact.format(count)

const countOf = (reaction: BubbleReaction) => reaction.count ?? 1

const nameOf = (reaction: BubbleReaction) =>
  reaction.label ?? (typeof reaction.emoji === 'string' ? reaction.emoji : '')

const describe = (reaction: BubbleReaction) => {
  const count = countOf(reaction)
  return (
    [nameOf(reaction), count > 1 ? String(count) : null]
      .filter(Boolean)
      .join(', ') || undefined
  )
}

export const pickVisibleReactions = (
  reactions: BubbleReaction[],
  max: number
): number[] => {
  if (reactions.length <= max) return reactions.map((_, index) => index)
  const chosen = new Set<number>()
  reactions.forEach((reaction, index) => {
    if (reaction.selected && chosen.size < max) chosen.add(index)
  })
  reactions.forEach((_, index) => {
    if (chosen.size < max) chosen.add(index)
  })
  return [...chosen].sort((a, b) => a - b)
}

interface Indexed {
  reaction: BubbleReaction
  index: number
}

const ReactionsMenu = ({
  trigger,
  items,
  title,
  side,
  onReactionClick,
}: {
  trigger: React.ReactElement
  items: Indexed[]
  title: string
  side: 'start' | 'end'
  onReactionClick?: (reaction: BubbleReaction, index: number) => void
}) => {
  const menuItems: DropdownItemDef[] = [
    { type: 'label', label: title },
    ...items.map(({ reaction, index }) => ({
      id: String(index),
      type: onReactionClick ? ('checkbox' as const) : ('item' as const),
      checked: Boolean(reaction.selected),
      onCheckedChange: onReactionClick
        ? () => onReactionClick(reaction, index)
        : undefined,
      label: (
        <span className={styles.menuRow}>
          <span aria-hidden="true" className={styles.emoji}>
            {reaction.emoji}
          </span>
          <span className={styles.menuName}>{nameOf(reaction)}</span>
          <span className={styles.menuCount}>
            {formatReactionCount(countOf(reaction))}
          </span>
        </span>
      ),
    })),
  ]
  return (
    <Dropdown
      trigger={trigger}
      items={menuItems}
      align={side === 'end' ? 'end' : 'start'}
      width="auto"
      closeOnSelect={!onReactionClick}
    />
  )
}

const defaultOverflowLabel = (count: number) =>
  `${count} more ${count === 1 ? 'reaction' : 'reactions'}`

export const BubbleReactions = ({
  reactions,
  side,
  overlap,
  layout = 'chips',
  max = 4,
  label = 'Reactions',
  overflowLabel = defaultOverflowLabel,
  onReactionClick,
  renderOverflow,
}: BubbleReactionsProps) => {
  const wrap = (trigger: React.ReactElement, items: Indexed[]) =>
    renderOverflow ? (
      renderOverflow(trigger, {
        hidden: items.map(item => item.reaction),
        reactions,
      })
    ) : (
      <ReactionsMenu
        trigger={trigger}
        items={items}
        title={label}
        side={side}
        onReactionClick={onReactionClick}
      />
    )
  const indexed = reactions.map((reaction, index) => ({ reaction, index }))

  if (layout === 'summary') {
    const top = [...indexed]
      .sort(
        (a, b) => countOf(b.reaction) - countOf(a.reaction) || a.index - b.index
      )
      .slice(0, SUMMARY_EMOJI)
    const total = reactions.reduce(
      (sum, reaction) => sum + countOf(reaction),
      0
    )
    const selected = reactions.some(reaction => reaction.selected)
    const accessibleName = [label, ...reactions.map(describe)]
      .filter(Boolean)
      .join(', ')

    return (
      <div
        data-testid="bubble-reactions"
        data-layout="summary"
        className={styles.reactions({ side, overlap })}
      >
        {wrap(
          <button
            type="button"
            aria-label={accessibleName}
            data-testid="bubble-reactions-summary"
            className={styles.reaction({ selected, interactive: true })}
          >
            <span aria-hidden="true" className={styles.summaryEmoji}>
              {top.map(({ reaction, index }) => (
                <span key={index} className={styles.emoji}>
                  {reaction.emoji}
                </span>
              ))}
            </span>
            {total > 1 && (
              <span aria-hidden="true">{formatReactionCount(total)}</span>
            )}
          </button>,
          indexed
        )}
      </div>
    )
  }

  const visible = pickVisibleReactions(reactions, max)
  const visibleSet = new Set(visible)
  const hidden = indexed.filter(({ index }) => !visibleSet.has(index))

  return (
    <div
      role="group"
      aria-label={label}
      data-testid="bubble-reactions"
      data-layout="chips"
      className={styles.reactions({ side, overlap })}
    >
      {visible.map(index => {
        const reaction = reactions[index]
        const count = countOf(reaction)
        const content = (
          <>
            <span aria-hidden="true" className={styles.emoji}>
              {reaction.emoji}
            </span>
            {count > 1 && (
              <span aria-hidden="true">{formatReactionCount(count)}</span>
            )}
          </>
        )
        const className = styles.reaction({
          selected: Boolean(reaction.selected),
          interactive: Boolean(onReactionClick),
        })
        return onReactionClick ? (
          <button
            key={index}
            type="button"
            aria-label={describe(reaction)}
            aria-pressed={Boolean(reaction.selected)}
            className={className}
            onClick={() => onReactionClick(reaction, index)}
          >
            {content}
          </button>
        ) : (
          <span
            key={index}
            role="img"
            aria-label={describe(reaction)}
            className={className}
          >
            {content}
          </span>
        )
      })}
      {hidden.length > 0 &&
        wrap(
          <button
            type="button"
            aria-label={overflowLabel(hidden.length)}
            data-testid="bubble-reactions-overflow"
            className={styles.reaction({ selected: false, interactive: true })}
          >
            <span aria-hidden="true">+{hidden.length}</span>
          </button>,
          hidden
        )}
    </div>
  )
}
