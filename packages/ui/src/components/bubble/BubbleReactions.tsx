'use client'

import { useEffect, useRef } from 'react'
import { AnimatedNumber, Burst } from '@/components/animate'
import { Tooltip } from '@/components/tooltip'
import { useBurst } from '@/hooks/use-burst'
import { usePresenceList, type PresenceProps } from '@/hooks/use-presence'
import { styles } from './styles'
import { BubbleReactionDetails } from './BubbleReactionDetails'
import {
  countOf,
  defaultOthersLabel,
  describeReaction,
  formatReactionCount,
  iconOf,
  nameOf,
  reactionKey,
  whoReacted,
  type BubbleReaction,
  type IndexedReaction,
} from './reactionUtils'

export {
  formatReactionCount,
  reactionKey,
  type BubbleReaction,
  type BubbleReactionUser,
} from './reactionUtils'

export type BubbleReactionsLayout = 'chips' | 'summary'
export type BubbleReactionAnimation = 'burst' | 'pop' | 'none'
export type BubbleReactionsTooltip =
  | boolean
  | ((reaction: BubbleReaction) => React.ReactNode)

export interface BubbleReactionsOverflowContext {
  hidden: BubbleReaction[]
  reactions: BubbleReaction[]
}

export interface BubbleReactionsProps {
  reactions: BubbleReaction[]
  side: 'start' | 'end'
  overlap: boolean
  flush?: boolean
  align?: 'side' | 'left' | 'right'
  edge?: 'top' | 'bottom'
  layout?: BubbleReactionsLayout
  max?: number
  label?: string
  animation?: BubbleReactionAnimation
  overflowLabel?: (count: number) => string
  othersLabel?: (count: number) => string
  tooltip?: BubbleReactionsTooltip
  onReactionClick?: (reaction: BubbleReaction, index: number) => void
  renderOverflow?: (
    trigger: React.ReactElement,
    context: BubbleReactionsOverflowContext
  ) => React.ReactNode
}

const SUMMARY_EMOJI = 3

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

type Indexed = IndexedReaction

type Wrap = (trigger: React.ReactElement, items: Indexed[]) => React.ReactNode

type TipFor = (reaction: BubbleReaction) => React.ReactNode

const defaultOverflowLabel = (count: number) =>
  `${count} more ${count === 1 ? 'reaction' : 'reactions'}`

export const BubbleReactions = ({
  reactions,
  side,
  overlap,
  flush = false,
  align = 'side',
  edge = 'bottom',
  layout = 'chips',
  max = 4,
  label = 'Reactions',
  animation = 'burst',
  overflowLabel = defaultOverflowLabel,
  othersLabel = defaultOthersLabel,
  tooltip = true,
  onReactionClick,
  renderOverflow,
}: BubbleReactionsProps) => {
  const tipFor: TipFor = reaction => {
    if (tooltip === false) return null
    if (typeof tooltip === 'function') return tooltip(reaction)
    const people = whoReacted(reaction, othersLabel)
    if (!people) return null
    const name = nameOf(reaction)
    return (
      <span className={styles.tip}>
        {name && <span className={styles.tipName}>{name}</span>}
        <span>{people}</span>
      </span>
    )
  }
  const details: Wrap = (trigger, items) => (
    <BubbleReactionDetails
      trigger={trigger}
      items={items}
      title={label}
      side={side}
      othersLabel={othersLabel}
      onReactionClick={onReactionClick}
    />
  )
  const wrap: Wrap = (trigger, items) =>
    renderOverflow
      ? renderOverflow(trigger, {
          hidden: items.map(item => item.reaction),
          reactions,
        })
      : details(trigger, items)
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
    const accessibleName = [label, ...reactions.map(describeReaction)]
      .filter(Boolean)
      .join(', ')

    return (
      <div
        data-testid="bubble-reactions"
        data-layout="summary"
        className={styles.reactions({ side, overlap, flush, align, edge })}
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
      flush={flush}
      align={align}
      edge={edge}
      max={max}
      label={label}
      animation={animation}
      overflowLabel={overflowLabel}
      onReactionClick={onReactionClick}
      wrap={wrap}
      details={details}
      tipFor={tipFor}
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
              {iconOf(reaction)}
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
  details: Wrap
  tipFor: TipFor
}

const ReactionChip = ({
  reaction,
  index,
  animation,
  presence,
  onReactionClick,
  details,
  tipFor,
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
          {iconOf(reaction)}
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
  const showsDetails = !onReactionClick && Boolean(reaction.users?.length)
  const className = styles.reaction({
    selected,
    interactive: Boolean(onReactionClick) || showsDetails,
  })
  const tip = exiting ? null : tipFor(reaction)
  const withTip = (node: React.ReactElement) =>
    tip ? (
      <Tooltip content={tip} size="xs">
        {node}
      </Tooltip>
    ) : (
      node
    )
  if (showsDetails)
    return details(
      withTip(
        <button
          type="button"
          aria-label={describeReaction(reaction)}
          aria-hidden={exiting || undefined}
          tabIndex={exiting ? -1 : undefined}
          data-testid="bubble-reaction"
          className={className}
          {...presence}
        >
          {content}
        </button>
      ),
      [{ reaction, index }]
    )
  return onReactionClick ? (
    withTip(
      <button
        type="button"
        aria-label={describeReaction(reaction)}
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
    )
  ) : (
    <span
      role="img"
      aria-label={describeReaction(reaction)}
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
  flush: boolean
  align: 'side' | 'left' | 'right'
  edge: 'top' | 'bottom'
  max: number
  label: string
  animation: BubbleReactionAnimation
  overflowLabel: (count: number) => string
  onReactionClick?: (reaction: BubbleReaction, index: number) => void
  wrap: Wrap
  details: Wrap
  tipFor: TipFor
}

const keyOfIndexed = ({ reaction, index }: Indexed) =>
  reactionKey(reaction, index)

const ReactionChips = ({
  reactions,
  indexed,
  side,
  overlap,
  flush,
  align,
  edge,
  max,
  label,
  animation,
  overflowLabel,
  onReactionClick,
  wrap,
  details,
  tipFor,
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
      className={styles.reactions({ side, overlap, flush, align, edge })}
    >
      {shown.map(entry => (
        <ReactionChip
          key={entry.key}
          reaction={entry.item.reaction}
          index={entry.item.index}
          animation={animation}
          presence={entry.props}
          onReactionClick={onReactionClick}
          details={details}
          tipFor={tipFor}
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
