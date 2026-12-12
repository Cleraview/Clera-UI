'use client'

import { useEffect, useRef } from 'react'
import { Dropdown, type DropdownItemDef } from '@/components/dropdown-menu'
import { AnimatedNumber, Burst } from '@/components/animate'
import { useBurst } from '@/hooks/use-burst'
import { usePresenceList, type PresenceProps } from '@/hooks/use-presence'
import { styles } from './styles'

export interface BubbleReaction {
  id?: string
  emoji: React.ReactNode
  count?: number
  selected?: boolean
  label?: string
}

export type BubbleReactionsLayout = 'chips' | 'summary'
export type BubbleReactionAnimation = 'burst' | 'pop' | 'none'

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
  animation?: BubbleReactionAnimation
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

export const reactionKey = (reaction: BubbleReaction, index: number) =>
  reaction.id ?? (nameOf(reaction) || String(index))

type ReactMotion = 'react' | 'unreact'

const useReactMotion = (
  selected: boolean,
  animation: BubbleReactionAnimation,
  entering = false
) => {
  const burst = useBurst<ReactMotion>()
  const { fire } = burst
  const previous = useRef(entering ? false : selected)

  useEffect(() => {
    if (previous.current === selected) return
    previous.current = selected
    if (animation !== 'none') fire(selected ? 'react' : 'unreact')
  }, [selected, animation, fire])

  return burst
}

const ReactEmoji = ({
  children,
  motion,
  animation,
}: {
  children: React.ReactNode
  motion: ReturnType<typeof useReactMotion>
  animation: BubbleReactionAnimation
}) => (
  <span className={styles.emojiWrap}>
    <span
      key={motion.count}
      className={styles.emojiMotion({
        motion: motion.playing && motion.kind ? motion.kind : 'none',
      })}
    >
      {children}
    </span>
    {animation === 'burst' && motion.playing && motion.kind === 'react' && (
      <Burst
        key={`burst-${motion.count}`}
        particles={8}
        distance={20}
        data-testid="bubble-reaction-burst"
      />
    )}
  </span>
)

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
  animation = 'burst',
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
          <SummaryPill
            accessibleName={accessibleName}
            top={top.map(item => item.reaction)}
            total={total}
            selected={reactions.some(reaction => reaction.selected)}
            animation={animation}
          />,
          indexed
        )}
      </div>
    )
  }

  return (
    <ReactionChips
      reactions={reactions}
      indexed={indexed}
      side={side}
      overlap={overlap}
      max={max}
      label={label}
      animation={animation}
      overflowLabel={overflowLabel}
      onReactionClick={onReactionClick}
      wrap={wrap}
    />
  )
}

interface SummaryPillProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  accessibleName: string
  top: BubbleReaction[]
  total: number
  selected: boolean
  animation: BubbleReactionAnimation
}

const SummaryPill = ({
  accessibleName,
  top,
  total,
  selected,
  animation,
  ...props
}: SummaryPillProps) => {
  const motion = useReactMotion(selected, animation)
  return (
    <button
      type="button"
      aria-label={accessibleName}
      data-testid="bubble-reactions-summary"
      className={styles.reaction({ selected, interactive: true })}
      {...props}
    >
      <ReactEmoji motion={motion} animation={animation}>
        <span aria-hidden="true" className={styles.summaryEmoji}>
          {top.map((reaction, index) => (
            <span key={reactionKey(reaction, index)} className={styles.emoji}>
              {reaction.emoji}
            </span>
          ))}
        </span>
      </ReactEmoji>
      {total > 1 && (
        <AnimatedNumber
          aria-hidden="true"
          value={total}
          format={formatReactionCount}
        />
      )}
    </button>
  )
}

interface ReactionChipProps {
  reaction: BubbleReaction
  index: number
  animation: BubbleReactionAnimation
  presence: PresenceProps
  onReactionClick?: (reaction: BubbleReaction, index: number) => void
}

const ReactionChip = ({
  reaction,
  index,
  animation,
  presence,
  onReactionClick,
}: ReactionChipProps) => {
  const selected = Boolean(reaction.selected)
  const exiting = presence['data-state'] === 'exiting'
  const motion = useReactMotion(
    selected,
    animation,
    presence['data-state'] === 'entering'
  )
  const count = countOf(reaction)
  const content = (
    <>
      <ReactEmoji motion={motion} animation={animation}>
        <span aria-hidden="true" className={styles.emoji}>
          {reaction.emoji}
        </span>
      </ReactEmoji>
      {count > 1 && (
        <AnimatedNumber
          aria-hidden="true"
          value={count}
          format={formatReactionCount}
        />
      )}
    </>
  )
  const className = styles.reaction({
    selected,
    interactive: Boolean(onReactionClick),
  })
  return onReactionClick ? (
    <button
      type="button"
      aria-label={describe(reaction)}
      aria-pressed={selected}
      aria-hidden={exiting || undefined}
      tabIndex={exiting ? -1 : undefined}
      data-testid="bubble-reaction"
      className={className}
      onClick={() => onReactionClick(reaction, index)}
      {...presence}
    >
      {content}
    </button>
  ) : (
    <span
      role="img"
      aria-label={describe(reaction)}
      aria-hidden={exiting || undefined}
      data-testid="bubble-reaction"
      className={className}
      {...presence}
    >
      {content}
    </span>
  )
}

interface ReactionChipsProps {
  reactions: BubbleReaction[]
  indexed: Indexed[]
  side: 'start' | 'end'
  overlap: boolean
  max: number
  label: string
  animation: BubbleReactionAnimation
  overflowLabel: (count: number) => string
  onReactionClick?: (reaction: BubbleReaction, index: number) => void
  wrap: (trigger: React.ReactElement, items: Indexed[]) => React.ReactNode
}

const keyOfIndexed = ({ reaction, index }: Indexed) =>
  reactionKey(reaction, index)

const ReactionChips = ({
  reactions,
  indexed,
  side,
  overlap,
  max,
  label,
  animation,
  overflowLabel,
  onReactionClick,
  wrap,
}: ReactionChipsProps) => {
  const visible = pickVisibleReactions(reactions, max)
  const visibleSet = new Set(visible)
  const hidden = indexed.filter(({ index }) => !visibleSet.has(index))
  const shown = usePresenceList(
    indexed.filter(({ index }) => visibleSet.has(index)),
    keyOfIndexed
  )

  return (
    <div
      role="group"
      aria-label={label}
      data-testid="bubble-reactions"
      data-layout="chips"
      className={styles.reactions({ side, overlap })}
    >
      {shown.map(entry => (
        <ReactionChip
          key={entry.key}
          reaction={entry.item.reaction}
          index={entry.item.index}
          animation={animation}
          presence={entry.props}
          onReactionClick={onReactionClick}
        />
      ))}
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
