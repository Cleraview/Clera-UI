'use client'

import { forwardRef, useId } from 'react'
import { FiAlertCircle, FiCheck, FiClock, FiSmile } from 'react-icons/fi'
import { IoCheckmarkDone } from 'react-icons/io5'
import { cn } from '@/utils/tailwind/tailwind'
import { BUBBLE_VARIANTS, styles } from './styles'
import { useBubbleGroup } from './context'
import { ProgressBorder, type ProgressVariant } from '@/components/progress'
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
} from './BubbleReactions'
import {
  BubbleReactionPicker,
  DEFAULT_QUICK_REACTIONS,
  toQuickReaction,
  type BubbleQuickReaction,
  type BubbleReactionPickerPlacement,
} from './BubbleReactionPicker'
import {
  useReactionPicker,
  type BubbleReactionTrigger,
  type ReactionPickerAnchor,
} from './hooks/useReactionPicker'
import { useBurst } from '@/hooks/use-burst'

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
  reactionButton?: boolean
  reactionButtonIcon?: React.ReactNode
  animate?: boolean
  maxReactions?: number
  reactionsOverflowLabel?: (count: number) => string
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
      tail: tailProp,
      typing = false,
      typingLabel = 'Typing',
      attachments,
      actions,
      actionsPlacement = 'outside',
      progress,
      progressVariant = 'bar',
      progressLabel = 'Uploading',
      reactions,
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
      reactionButton = true,
      reactionButtonIcon,
      animate = false,
      maxReactions,
      reactionsOverflowLabel,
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
    const pickerId = useId()
    const triggers = Array.isArray(reactionTrigger)
      ? reactionTrigger
      : [reactionTrigger]
    const pickerEnabled = Boolean(onReact) && !typing
    const heart = useBurst({ duration: 900 })
    const picker = useReactionPicker({
      enabled: pickerEnabled,
      triggers,
      open: reactionPickerOpen,
      onOpenChange: onReactionPickerOpenChange,
      onDoubleClick: () => {
        heart.fire()
        onReact?.(doubleClickReaction, 'doubleclick')
      },
    })
    const showReactionButton = pickerEnabled && reactionButton
    const reactionButtonNode = showReactionButton && (
      <button
        type="button"
        aria-label={reactionPickerLabel}
        aria-controls={picker.open ? `${pickerId}-${picker.anchor}` : undefined}
        data-testid="bubble-reaction-button"
        className={styles.reactionButton}
        {...picker.buttonProps}
      >
        {reactionButtonIcon ?? <FiSmile aria-hidden="true" />}
      </button>
    )
    const pickerOptions = (quickReactions ?? DEFAULT_QUICK_REACTIONS).map(
      toQuickReaction
    )
    const renderPicker = (anchor: ReactionPickerAnchor) => (
      <BubbleReactionPicker
        id={`${pickerId}-${anchor}`}
        open={picker.open && picker.anchor === anchor}
        side={side}
        anchor={anchor}
        placement={reactionPickerPlacement}
        highlight={reactionPickerHighlight}
        options={pickerOptions}
        selected={selectedEmoji}
        label={reactionPickerLabel}
        extra={reactionPickerExtra}
        focusOnOpen={picker.focusOnOpen}
        {...picker.hoverProps}
        onPick={emoji => {
          picker.pick()
          onReact?.(emoji, 'picker')
        }}
      />
    )
    const selectedEmoji = new Set(
      (reactions ?? [])
        .filter(reaction => reaction.selected)
        .map(reaction => reaction.emoji)
        .filter((emoji): emoji is string => typeof emoji === 'string')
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
            {doubleClickReaction}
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
          {pickerEnabled && renderPicker('bubble')}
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
          {reactions && reactions.length > 0 && (
            <BubbleReactions
              reactions={reactions}
              side={side}
              overlap={Boolean(children)}
              layout={reactionsLayout}
              max={maxReactions}
              label={reactionsLabel}
              animation={reactionAnimation}
              overflowLabel={reactionsOverflowLabel}
              onReactionClick={onReactionClick}
              renderOverflow={renderReactionsOverflow}
            />
          )}
          {showMeta && (
            <div className={styles.meta({ side })}>
              {showTime && <span>{time}</span>}
              {showStatus && (
                <span
                  role={failed ? 'alert' : undefined}
                  data-testid="bubble-status"
                  className={styles.status({ status })}
                >
                  {statusIcon}
                  <span
                    className={failed && !hideErrorText ? undefined : 'sr-only'}
                  >
                    {visibleStatusText}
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
            {showReactionButton && (
              <div className={styles.pickerAnchor} {...picker.anchorProps}>
                {reactionButtonNode}
                {renderPicker('button')}
              </div>
            )}
            {actionsOutside && actions}
          </div>
        )}
      </div>
    )
  }
)

Bubble.displayName = 'Bubble'
