'use client'

import { forwardRef, useId } from 'react'
import { FiAlertCircle, FiCheck, FiClock, FiSmile } from 'react-icons/fi'
import { IoCheckmarkDone } from 'react-icons/io5'
import { cn } from '@/utils/tailwind/tailwind'
import { BUBBLE_VARIANTS, styles } from './styles'
import { useBubbleGroup } from './context'
import { ProgressBorder, type ProgressVariant } from '@/components/progress'
import { Tooltip } from '@/components/tooltip'
import {
  BubbleProgressBar,
  BubbleProgressSkeleton,
  type BubbleProgressVariant,
} from './BubbleProgress'
import { BubbleTail } from './BubbleTail'
import {
  BubbleReactions,
  type BubbleReaction,
  type BubbleReactionAnimation,
  type BubbleReactionsLayout,
  type BubbleReactionsOverflowContext,
  type BubbleReactionsTooltip,
} from './BubbleReactions'
import {
  BubbleReactionPicker,
  DEFAULT_QUICK_REACTIONS,
  toQuickReaction,
  type BubbleQuickReaction,
  type BubbleReactionPickerPlacement,
} from './BubbleReactionPicker'
import type {
  ReactionPickerAnimation,
  ReactionPickerHoverEffect,
  ReactionPickerSize,
  ReactionPickerTooltip,
} from '@/components/reaction-picker'
import {
  useReactionPicker,
  type BubbleReactionTrigger,
} from './hooks/useReactionPicker'
import { useBurst } from '@/hooks/use-burst'
import { useControllableState } from '@/hooks/use-controllable-state'
import { toggleReaction, type BubbleReactionUser } from './reactionUtils'

export type BubbleSide = 'start' | 'end'
export type BubbleVariant = (typeof BUBBLE_VARIANTS)[number]
export type BubblePosition = 'single' | 'first' | 'middle' | 'last'
export type BubbleActionsPlacement =
  | 'outside'
  | 'inside'
  | 'top-left'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-right'
export type BubbleReactSource = 'picker' | 'doubleclick'
export type BubbleReactionChangeSource = BubbleReactSource | 'chip'

export interface BubbleReactionsChange {
  emoji: React.ReactNode
  selected: boolean
  source: BubbleReactionChangeSource
}
export type BubbleStatus = 'sending' | 'sent' | 'delivered' | 'read' | 'error'

export interface BubbleProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  'title'
> {
  side?: BubbleSide
  variant?: BubbleVariant
  position?: BubblePosition
  avatar?: React.ReactNode
  name?: React.ReactNode
  time?: React.ReactNode
  status?: BubbleStatus
  statusLabels?: Partial<Record<BubbleStatus, string>>
  statusTime?: Date | number | string
  formatStatusTime?: (time: Date, status: BubbleStatus, label: string) => string
  tail?: boolean
  typing?: boolean
  typingLabel?: string
  attachments?: React.ReactNode
  actions?: React.ReactNode
  actionsPlacement?: BubbleActionsPlacement
  progress?: number | null
  progressVariant?: BubbleProgressVariant
  progressLabel?: string
  reactions?: BubbleReaction[]
  defaultReactions?: BubbleReaction[]
  onReactionsChange?: (
    reactions: BubbleReaction[],
    change: BubbleReactionsChange
  ) => void
  reactionUser?: BubbleReactionUser
  reactionsLabel?: string
  reactionsLayout?: BubbleReactionsLayout
  reactionAnimation?: BubbleReactionAnimation
  onReact?: (emoji: string, source: BubbleReactSource) => void
  quickReactions?: Array<string | BubbleQuickReaction>
  reactionTrigger?: BubbleReactionTrigger | BubbleReactionTrigger[]
  doubleClickReaction?: string
  reactionPickerOpen?: boolean
  onReactionPickerOpenChange?: (open: boolean) => void
  reactionPickerLabel?: string
  reactionPickerPlacement?: BubbleReactionPickerPlacement
  reactionPickerHighlight?: boolean
  reactionPickerExtra?: React.ReactNode
  reactionPickerSize?: ReactionPickerSize
  reactionPickerAnimation?: ReactionPickerAnimation
  reactionPickerHoverEffect?: ReactionPickerHoverEffect
  reactionPickerTooltip?: ReactionPickerTooltip
  reactionButton?: boolean
  reactionButtonIcon?: React.ReactNode
  animate?: boolean
  maxReactions?: number
  reactionsOverflowLabel?: (count: number) => string
  reactionsOthersLabel?: (count: number) => string
  reactionsTooltip?: BubbleReactionsTooltip
  onReactionClick?: (reaction: BubbleReaction, index: number) => void
  renderReactionsOverflow?: (
    trigger: React.ReactElement,
    context: BubbleReactionsOverflowContext
  ) => React.ReactNode
  errorMessage?: React.ReactNode
  statusIcons?: Partial<Record<BubbleStatus, React.ReactNode>>
  onRetry?: () => void
  retryLabel?: string
}

const DEFAULT_TRIGGERS: BubbleReactionTrigger[] = ['hover', 'longpress']

const PROGRESS_VARIANTS: Record<BubbleVariant, ProgressVariant> = {
  primary: 'primary',
  light: 'primary',
  outline: 'primary',
  success: 'success',
  info: 'info',
  warning: 'warning',
  destructive: 'destructive',
}

const STATUS_LABELS: Record<BubbleStatus, string> = {
  sending: 'Sending',
  sent: 'Sent',
  delivered: 'Delivered',
  read: 'Read',
  error: 'Not sent',
}

const statusDate = new Intl.DateTimeFormat(undefined, {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
})

const statusClock = new Intl.DateTimeFormat(undefined, {
  hour: 'numeric',
  minute: '2-digit',
})

export const formatBubbleStatusTime = (
  time: Date,
  _status: BubbleStatus,
  label: string
) => `${label} on ${statusDate.format(time)} at ${statusClock.format(time)}`

const toDate = (value: Date | number | string) => {
  const date = value instanceof Date ? value : new Date(value)
  return Number.isNaN(date.getTime()) ? null : date
}

const STATUS_ICONS: Record<
  BubbleStatus,
  React.ComponentType<{ className?: string }>
> = {
  sending: FiClock,
  sent: FiCheck,
  delivered: IoCheckmarkDone,
  read: IoCheckmarkDone,
  error: FiAlertCircle,
}

export const Bubble = forwardRef<HTMLDivElement, BubbleProps>(
  (
    {
      side: sideProp,
      variant: variantProp,
      position: positionProp,
      avatar: avatarProp,
      name: nameProp,
      time,
      status,
      statusLabels,
      statusTime,
      formatStatusTime = formatBubbleStatusTime,
      tail: tailProp,
      typing = false,
      typingLabel = 'Typing',
      attachments,
      actions,
      actionsPlacement = 'outside',
      progress,
      progressVariant = 'bar',
      progressLabel = 'Uploading',
      reactions: reactionsProp,
      defaultReactions,
      onReactionsChange,
      reactionUser,
      reactionsLabel,
      reactionsLayout,
      reactionAnimation = 'burst',
      onReact,
      quickReactions,
      reactionTrigger = DEFAULT_TRIGGERS,
      doubleClickReaction = '❤️',
      reactionPickerOpen,
      onReactionPickerOpenChange,
      reactionPickerLabel = 'Add reaction',
      reactionPickerPlacement = 'top',
      reactionPickerHighlight = true,
      reactionPickerExtra,
      reactionPickerSize,
      reactionPickerAnimation,
      reactionPickerHoverEffect,
      reactionPickerTooltip,
      reactionButton = true,
      reactionButtonIcon,
      animate = false,
      maxReactions,
      reactionsOverflowLabel,
      reactionsOthersLabel,
      reactionsTooltip,
      onReactionClick,
      renderReactionsOverflow,
      errorMessage,
      statusIcons,
      onRetry,
      retryLabel = 'Retry',
      className,
      children,
      ...props
    },
    ref
  ) => {
    const group = useBubbleGroup()
    const side = sideProp ?? group.side ?? 'start'
    const variant =
      variantProp ?? group.variant ?? (side === 'end' ? 'primary' : 'light')
    const position = positionProp ?? group.position ?? 'single'
    const avatar = avatarProp ?? group.avatar
    const name = nameProp ?? group.name
    const opensGroup = position === 'single' || position === 'first'
    const closesGroup = position === 'single' || position === 'last'
    const failed = status === 'error'
    const uploading = progress !== undefined
    const actionsInside = Boolean(actions) && actionsPlacement === 'inside'
    const actionsOutside = Boolean(actions) && actionsPlacement === 'outside'
    const actionsCorner =
      Boolean(actions) && !actionsInside && !actionsOutside
        ? (actionsPlacement as Exclude<
            BubbleActionsPlacement,
            'inside' | 'outside'
          >)
        : null
    const tailEnabled = Boolean(tailProp ?? group.tail)
    const showTail = tailEnabled && closesGroup
    const StatusIcon = status ? STATUS_ICONS[status] : null
    const statusText = status
      ? (statusLabels?.[status] ?? STATUS_LABELS[status])
      : null
    const showTime = closesGroup && Boolean(time)
    const showStatus = Boolean(status) && (closesGroup || failed)
    const showMeta = showTime || showStatus
    const hasErrorMessage =
      failed && errorMessage !== undefined && errorMessage !== null
    const hideErrorText = failed && errorMessage === false
    const visibleStatusText =
      hasErrorMessage && !hideErrorText ? errorMessage : statusText
    const customStatusIcon = status ? statusIcons?.[status] : undefined
    const statusTimeDate =
      statusTime === undefined || statusTime === null
        ? null
        : toDate(statusTime)
    const statusTooltip =
      status && statusText && statusTime !== undefined && statusTime !== null
        ? statusTimeDate
          ? formatStatusTime(statusTimeDate, status, statusText)
          : String(statusTime)
        : null
    const pickerId = useId()
    const triggers = Array.isArray(reactionTrigger)
      ? reactionTrigger
      : [reactionTrigger]
    const reactive =
      defaultReactions !== undefined || onReactionsChange !== undefined
    const [reactions, setReactions] = useControllableState<
      BubbleReaction[],
      [BubbleReactionsChange]
    >({
      value: reactionsProp,
      defaultValue: defaultReactions ?? [],
      onChange: onReactionsChange,
    })
    const pickerOptions = (quickReactions ?? DEFAULT_QUICK_REACTIONS).map(
      toQuickReaction
    )
    const applyReaction = (
      emoji: React.ReactNode,
      source: BubbleReactionChangeSource
    ) => {
      if (!reactive) return
      const label = pickerOptions.find(option => option.emoji === emoji)?.label
      const next = toggleReaction(reactions, emoji, {
        onlyAdd: source === 'doubleclick',
        user: reactionUser,
        label,
      })
      const selected = Boolean(
        next.find(reaction => reaction.emoji === emoji)?.selected
      )
      setReactions(next, { emoji, source, selected })
    }
    const pickerEnabled = (Boolean(onReact) || reactive) && !typing
    const heart = useBurst({ duration: 900 })
    const picker = useReactionPicker({
      enabled: pickerEnabled,
      triggers,
      open: reactionPickerOpen,
      onOpenChange: onReactionPickerOpenChange,
      onDoubleClick: () => {
        heart.fire()
        onReact?.(doubleClickReaction, 'doubleclick')
        applyReaction(doubleClickReaction, 'doubleclick')
      },
    })
    const showReactionButton = pickerEnabled && reactionButton
    const reactionButtonNode = showReactionButton && (
      <button
        type="button"
        aria-label={reactionPickerLabel}
        aria-controls={picker.open ? pickerId : undefined}
        data-testid="bubble-reaction-button"
        className={styles.reactionButton}
        {...picker.buttonProps}
      >
        {reactionButtonIcon ?? <FiSmile aria-hidden="true" />}
      </button>
    )
    const iconFor = new Map(
      pickerOptions
        .filter(option => option.icon !== undefined)
        .map(option => [option.emoji, option.icon])
    )
    const shownReactions = iconFor.size
      ? reactions.map(reaction =>
          reaction.icon === undefined &&
          typeof reaction.emoji === 'string' &&
          iconFor.has(reaction.emoji)
            ? { ...reaction, icon: iconFor.get(reaction.emoji) }
            : reaction
        )
      : reactions
    const selectedEmoji = new Set(
      reactions
        .filter(reaction => reaction.selected)
        .map(reaction => reaction.emoji)
        .filter((emoji): emoji is string => typeof emoji === 'string')
    )
    const reactionPicker = pickerEnabled && (
      <BubbleReactionPicker
        id={pickerId}
        open={picker.open}
        side={side}
        anchor={picker.anchor}
        anchorRef={picker.anchorRef}
        placement={reactionPickerPlacement}
        highlight={reactionPickerHighlight}
        options={pickerOptions}
        selected={selectedEmoji}
        label={reactionPickerLabel}
        extra={reactionPickerExtra}
        size={reactionPickerSize}
        animation={reactionPickerAnimation}
        hoverEffect={reactionPickerHoverEffect}
        tooltip={reactionPickerTooltip}
        focusOnOpen={picker.focusOnOpen}
        onClose={picker.close}
        isInside={picker.isInside}
        {...picker.hoverProps}
        onPick={emoji => {
          picker.pick()
          onReact?.(emoji, 'picker')
          applyReaction(emoji, 'picker')
        }}
      />
    )
    const statusIcon =
      customStatusIcon !== undefined ? (
        <span aria-hidden="true" className={styles.statusIcon}>
          {customStatusIcon}
        </span>
      ) : (
        StatusIcon && (
          <StatusIcon aria-hidden="true" className={styles.statusIcon} />
        )
      )

    const statusTextShown = failed && !hideErrorText
    const withStatusTooltip = (node: React.ReactElement) =>
      statusTooltip ? (
        <Tooltip content={statusTooltip} size="xs">
          {node}
        </Tooltip>
      ) : (
        node
      )

    const body = (
      <div
        data-tail={showTail || undefined}
        className={styles.body({
          variant,
          side,
          position,
          tail: showTail,
          tailSpace: tailEnabled,
        })}
        {...(typing ? { role: 'status', 'aria-label': typingLabel } : {})}
        {...(pickerEnabled ? picker.bodyProps : {})}
      >
        {typing ? (
          <span aria-hidden="true" className={styles.typing}>
            <span className={cn(styles.dot, '[animation-delay:-0.3s]')} />
            <span className={cn(styles.dot, '[animation-delay:-0.15s]')} />
            <span className={styles.dot} />
          </span>
        ) : actionsInside ? (
          <div className={styles.inlineRow}>
            <div className={styles.inlineContent}>{children}</div>
            <div className={styles.innerActions}>{actions}</div>
          </div>
        ) : (
          children
        )}
        {actionsCorner && (
          <div
            data-testid="bubble-corner-actions"
            className={styles.cornerActions({ placement: actionsCorner })}
          >
            {actions}
          </div>
        )}
        {uploading && progressVariant === 'bar' && (
          <BubbleProgressBar
            progress={progress ?? null}
            label={progressLabel}
          />
        )}
        {uploading && progressVariant === 'skeleton' && (
          <BubbleProgressSkeleton
            progress={progress ?? null}
            label={progressLabel}
          />
        )}
        {showTail && <BubbleTail side={side} variant={variant} />}
        {heart.playing && (
          <span
            key={heart.count}
            aria-hidden="true"
            data-testid="bubble-heart"
            className={styles.heart}
          >
            {iconFor.get(doubleClickReaction) ?? doubleClickReaction}
          </span>
        )}
      </div>
    )

    return (
      <div
        ref={ref}
        data-side={side}
        data-position={position}
        data-status={status}
        className={cn(
          styles.root({ side, position }),
          'group/bubble',
          className
        )}
        {...props}
      >
        {avatar && (
          <div
            aria-hidden={closesGroup ? undefined : true}
            className={styles.avatar({ visible: closesGroup })}
          >
            {avatar}
          </div>
        )}

        <div
          className={styles.column({
            side,
            animate,
            longPress: pickerEnabled && triggers.includes('longpress'),
          })}
          {...(pickerEnabled ? picker.containerProps : {})}
        >
          {reactionPicker}
          {name && opensGroup && <span className={styles.name}>{name}</span>}
          {attachments}
          {(children || typing) &&
            (uploading && progressVariant === 'border' ? (
              <ProgressBorder
                value={progress ?? null}
                aria-label={progressLabel}
                variant={PROGRESS_VARIANTS[variant]}
                className={styles.progressBorder}
              >
                {body}
              </ProgressBorder>
            ) : (
              body
            ))}
          {reactions.length > 0 && (
            <BubbleReactions
              reactions={shownReactions}
              side={side}
              overlap={Boolean(children)}
              layout={reactionsLayout}
              max={maxReactions}
              label={reactionsLabel}
              animation={reactionAnimation}
              overflowLabel={reactionsOverflowLabel}
              othersLabel={reactionsOthersLabel}
              tooltip={reactionsTooltip}
              onReactionClick={
                reactive
                  ? (reaction, index) => {
                      onReactionClick?.(reaction, index)
                      applyReaction(reaction.emoji, 'chip')
                    }
                  : onReactionClick
              }
              renderOverflow={renderReactionsOverflow}
            />
          )}
          {showMeta && (
            <div className={styles.meta({ side })}>
              {showTime && <span>{time}</span>}
              {showStatus &&
                withStatusTooltip(
                  <span
                    role={failed ? 'alert' : undefined}
                    data-testid="bubble-status"
                    className={styles.status({ status })}
                  >
                    {statusIcon}
                    <span className={statusTextShown ? undefined : 'sr-only'}>
                      {statusTextShown
                        ? visibleStatusText
                        : (statusTooltip ?? visibleStatusText)}
                    </span>
                  </span>
                )}
              {failed && onRetry && (
                <button
                  type="button"
                  className={styles.retry}
                  onClick={onRetry}
                >
                  {retryLabel}
                </button>
              )}
            </div>
          )}
        </div>

        {(actionsOutside || showReactionButton) && (
          <div className={styles.actions({ pinned: picker.open })}>
            {reactionButtonNode}
            {actionsOutside && actions}
          </div>
        )}
      </div>
    )
  }
)

Bubble.displayName = 'Bubble'
