'use client'

import { useEffect, useRef } from 'react'
import { AnimatedNumber, Burst } from '@/components/animate'
import { Tooltip } from '@/components/tooltip'
import { useBurst } from '@/hooks/motion/use-burst'
import { cn } from '@/utils/tailwind/tailwind'
import {
  usePresenceList,
  type PresenceProps,
} from '@/hooks/motion/use-presence'
import { reactionAppearance, styles } from './styles'
import { BubbleReactionDetails } from './BubbleReactionDetails'
import {
  appearanceOf,
  countOf,
  defaultOthersLabel,
  describeReaction,
  formatReactionCount,
  iconOf,
  nameOf,
  reactionKey,
  whoReacted,
  type BubbleReaction,
  type BubbleReactionVariant,
  type IndexedReaction,
} from './reactionUtils'

export {
  formatReactionCount,
  type BubbleReaction,
  type BubbleReactionAppearance,
  type BubbleReactionColor,
  type BubbleReactionUser,
  type BubbleReactionVariant,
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
  className?: string
  addon?: React.ReactNode
  variant?: BubbleReactionVariant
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

const pickVisibleReactions = (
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

const chipClass = (
  reaction: BubbleReaction | null,
  selected: boolean,
  interactive: boolean,
  fallback?: BubbleReactionVariant
) => {
  const appearance = appearanceOf(reaction ?? {}, fallback)
  return cn(
    styles.reaction({ selected, interactive }),
    appearance &&
      reactionAppearance({
        color: appearance.color,
        variant: appearance.variant,
        selected,
        interactive,
      }),
    reaction?.className
  )
}

const defaultOverflowLabel = (count: number) =>
  `${count} more ${count === 1 ? 'reaction' : 'reactions'}`

export const BubbleReactions = ({
  reactions,
  side,
  overlap,
  flush = false,
  align = 'side',
  edge = 'bottom',
  className,
  addon,
  variant,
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
    const name = nameOf(reaction)
    if (!people) {
      if (!reaction.label) return null
      const count = countOf(reaction)
      return (
        <span className={styles.tip}>
          <span className={styles.tipName}>
            {count > 1 ? `${name} · ${formatReactionCount(count)}` : name}
          </span>
        </span>
      )
    }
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
    const accessibleName = [
      label,
      total > 1 ? formatReactionCount(total) : null,
      ...reactions.map(describeReaction),
    ]
      .filter(Boolean)
      .join(', ')

    return (
      <div
        data-testid="bubble-reactions"
        data-layout="summary"
        className={cn(
          styles.reactions({ side, overlap, flush, align, edge }),
          className
        )}
      >
        {wrap(
          <SummaryPill
            accessibleName={accessibleName}
            top={top.map(item => item.reaction)}
            total={total}
            selected={reactions.some(reaction => reaction.selected)}
            animation={animation}
            variant={variant}
          />,
          indexed
        )}
        {addon}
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
      className={className}
      addon={addon}
      variant={variant}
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
  variant?: BubbleReactionVariant
}

const SummaryPill = ({
  accessibleName,
  top,
  total,
  selected,
  animation,
  variant,
  ...props
}: SummaryPillProps) => {
  const motion = useReactMotion(selected, animation)
  return (
    <button
      type="button"
      aria-label={accessibleName}
      data-testid="bubble-reactions-summary"
      className={chipClass(null, selected, true, variant)}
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
  variant?: BubbleReactionVariant
  onReactionClick?: (reaction: BubbleReaction, index: number) => void
  details: Wrap
  tipFor: TipFor
}

const ReactionChip = ({
  reaction,
  index,
  animation,
  presence,
  variant,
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
  const className = chipClass(
    reaction,
    selected,
    Boolean(onReactionClick) || showsDetails,
    variant
  )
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
  return onReactionClick
    ? withTip(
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
    : withTip(
        <span
          role="img"
          aria-label={describeReaction(reaction)}
          aria-hidden={exiting || undefined}
          tabIndex={tip ? 0 : undefined}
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
  className?: string
  addon?: React.ReactNode
  variant?: BubbleReactionVariant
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
  className,
  addon,
  variant,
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
      className={cn(
        styles.reactions({ side, overlap, flush, align, edge }),
        className
      )}
    >
      {shown.map(entry => (
        <ReactionChip
          key={entry.key}
          reaction={entry.item.reaction}
          index={entry.item.index}
          animation={animation}
          presence={entry.props}
          variant={variant}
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
            className={chipClass(null, false, true, variant)}
          >
            <span aria-hidden="true">+{hidden.length}</span>
          </button>,
          hidden
        )}
      {addon}
    </div>
  )
}
