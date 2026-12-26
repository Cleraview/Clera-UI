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
import { BubbleTail, type BubbleTailPlacement } from './BubbleTail'
import {
  BubbleReactions,
  type BubbleReaction,
  type BubbleReactionAnimation,
  type BubbleReactionsLayout,
  type BubbleReactionsOverflowContext,
  type BubbleReactionsTooltip,
  type BubbleReactionVariant,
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
import { useBurst } from '@/hooks/motion/use-burst'
import { useControllableState } from '@/hooks/utilities/use-controllable-state'
import { toggleReaction, type BubbleReactionUser } from './reactionUtils'

export type BubbleSide = 'start' | 'end'
export type BubbleVariant = (typeof BUBBLE_VARIANTS)[number]
export type BubblePosition = 'single' | 'first' | 'middle' | 'last'
export type BubbleAvatarAlign = 'bottom' | 'bubble' | 'top'
export type BubbleReactionsPlacement =
  | 'bottom'
  | 'bottom-left'
  | 'bottom-right'
  | 'top-left'
  | 'top-right'
export type BubbleTimePlacement =
  | 'bottom'
  | 'bottom-left'
  | 'bottom-right'
  | 'top-left'
  | 'top-right'
  | 'name'
  | 'inside'
export type BubbleActionsPlacement =
  | 'outside'
  | 'inside'
  | 'top-left'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-right'
export type BubbleReactionButtonPlacement = 'actions' | 'reactions'
export type BubbleSlot =
  | 'root'
  | 'avatar'
  | 'name'
  | 'body'
  | 'time'
  | 'meta'
  | 'status'
  | 'statusIcon'
  | 'reactions'
  | 'reactionButton'
  | 'actions'
export type BubbleClassNames = Partial<Record<BubbleSlot, string>>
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
  avatarAlign?: BubbleAvatarAlign
  name?: React.ReactNode
  time?: React.ReactNode
  timePlacement?: BubbleTimePlacement
  status?: BubbleStatus
  statusLabels?: Partial<Record<BubbleStatus, string>>
  statusTime?: Date | number | string
  formatStatusTime?: (time: Date, status: BubbleStatus, label: string) => string
  tail?: boolean
  typing?: boolean
  truncate?: boolean | number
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
  reactionsPlacement?: BubbleReactionsPlacement
  reactionsVariant?: BubbleReactionVariant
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
  reactionButtonPlacement?: BubbleReactionButtonPlacement
  classNames?: BubbleClassNames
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

type BubbleCorner = Exclude<BubbleActionsPlacement, 'inside' | 'outside'>

const MIRRORED_CORNERS: Record<BubbleCorner, BubbleCorner> = {
  'top-left': 'top-right',
  'top-right': 'top-left',
  'bottom-left': 'bottom-right',
  'bottom-right': 'bottom-left',
}

const META_ALIGN: Record<BubbleTimePlacement, 'side' | 'left' | 'right'> = {
  bottom: 'side',
  'bottom-left': 'left',
  'bottom-right': 'right',
  'top-left': 'side',
  'top-right': 'side',
  name: 'side',
  inside: 'side',
}

const TAIL_PLACEMENTS: Record<BubbleAvatarAlign, BubbleTailPlacement> = {
  bottom: 'bottom',
  bubble: 'center',
  top: 'top',
}

const PROGRESS_VARIANTS: Record<BubbleVariant, ProgressVariant> = {
  primary: 'primary',
  light: 'primary',
  outline: 'primary',
  ghost: 'primary',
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
      avatarAlign: avatarAlignProp,
      name: nameProp,
      time,
      timePlacement: timePlacementProp,
      status,
      statusLabels,
      statusTime,
      formatStatusTime = formatBubbleStatusTime,
      tail: tailProp,
      typing = false,
      truncate = false,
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
      reactionsPlacement: reactionsPlacementProp,
      reactionsVariant: reactionsVariantProp,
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
      reactionButtonPlacement = 'actions',
      classNames,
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
    const reactionsPlacement =
      reactionsPlacementProp ?? group.reactionsPlacement ?? 'bottom'
    const reactionsVariant = reactionsVariantProp ?? group.reactionsVariant
    const reactionsEdge = reactionsPlacement.startsWith('top')
      ? 'top'
      : 'bottom'
    const reactionsSide =
      reactionsPlacement === 'bottom'
        ? side === 'start'
          ? 'left'
          : 'right'
        : reactionsPlacement.endsWith('left')
          ? 'left'
          : 'right'
    const preferredCorner =
      Boolean(actions) && !actionsInside && !actionsOutside
        ? (actionsPlacement as BubbleCorner)
        : null
    const avatarAlign = avatarAlignProp ?? group.avatarAlign ?? 'bottom'
    const tailPlacement = TAIL_PLACEMENTS[avatarAlign]
    const anchorsGroup = tailPlacement === 'top' ? opensGroup : closesGroup
    const floatingAvatar = Boolean(avatar) && avatarAlign !== 'bottom'
    const tailEnabled = Boolean(tailProp ?? group.tail)
    const flush = variant === 'ghost'
    const showTail = tailEnabled && anchorsGroup && !flush
    const StatusIcon = status ? STATUS_ICONS[status] : null
    const statusText = status
      ? (statusLabels?.[status] ?? STATUS_LABELS[status])
      : null
    const timePlacement = timePlacementProp ?? group.timePlacement ?? 'bottom'
    const timeOnTop =
      timePlacement === 'name' ||
      timePlacement === 'top-left' ||
      timePlacement === 'top-right'
    const timeInside = timePlacement === 'inside'
    const timeMessage = timeOnTop ? opensGroup : timeInside || closesGroup
    const showTime = timeMessage && Boolean(time)
    const showStatus = Boolean(status) && (closesGroup || failed)
    const statusFollowsTime =
      showStatus && showTime && !failed && (timeOnTop || timeInside)
    const insideTime = showTime && timeInside && !typing
    const truncatedLines =
      truncate === true
        ? 1
        : typeof truncate === 'number' && truncate > 0
          ? truncate
          : 0
    const reactionsOverlap =
      Boolean(children) && !flush && !(reactionsEdge === 'bottom' && insideTime)
    const bottomTime = showTime && !timeOnTop && !timeInside
    const bottomStatus = showStatus && !statusFollowsTime
    const showMeta = bottomTime || bottomStatus
    const nameShown = Boolean(name) && opensGroup
    const nameTitle = typeof name === 'string' ? name : undefined
    const headerTime = showTime && timeOnTop
    const nameEdge = side === 'start' ? 'start' : 'end'
    const timeEdge =
      timePlacement === 'top-left'
        ? 'start'
        : timePlacement === 'top-right'
          ? 'end'
          : nameEdge
    const headerInline = nameShown && timeEdge === nameEdge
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
    const actionsCorner =
      preferredCorner &&
      reactions.length > 0 &&
      preferredCorner === `${reactionsEdge}-${reactionsSide}`
        ? MIRRORED_CORNERS[preferredCorner]
        : preferredCorner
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
    const buttonInReactions =
      showReactionButton &&
      reactionButtonPlacement === 'reactions' &&
      reactions.length > 0
    const buttonInActions = showReactionButton && !buttonInReactions
    const reactionButtonNode = showReactionButton && (
      <button
        type="button"
        aria-label={reactionPickerLabel}
        aria-controls={picker.open ? pickerId : undefined}
        data-testid="bubble-reaction-button"
        data-placement={buttonInReactions ? 'reactions' : 'actions'}
        className={cn(
          buttonInReactions ? styles.reactionChipButton : styles.reactionButton,
          classNames?.reactionButton
        )}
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
    const optionFor = new Map(
      pickerOptions.map(option => [option.emoji, option])
    )
    const shownReactions = reactions.map(reaction => {
      const option =
        typeof reaction.emoji === 'string'
          ? optionFor.get(reaction.emoji)
          : undefined
      if (!option) return reaction
      return {
        ...reaction,
        icon: reaction.icon ?? option.icon,
        color: reaction.color ?? option.color,
        variant: reaction.variant ?? option.variant,
        className: reaction.className ?? option.className,
        label: reaction.label ?? option.label,
      }
    })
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
        <span
          aria-hidden="true"
          className={cn(styles.statusIcon, classNames?.statusIcon)}
        >
          {customStatusIcon}
        </span>
      ) : (
        StatusIcon && (
          <StatusIcon
            aria-hidden="true"
            className={cn(styles.statusIcon, classNames?.statusIcon)}
          />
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

    const renderStatus = (inside: boolean) =>
      withStatusTooltip(
        <span
          role={failed ? 'alert' : undefined}
          data-testid="bubble-status"
          className={cn(
            inside
              ? styles.insideStatus({ status })
              : styles.status({ status, variant }),
            classNames?.status
          )}
        >
          {statusIcon}
          <span className={statusTextShown ? undefined : 'sr-only'}>
            {statusTextShown
              ? visibleStatusText
              : (statusTooltip ?? visibleStatusText)}
          </span>
        </span>
      )

    const headerTimeNode = (
      <span
        data-testid="bubble-time"
        className={cn(styles.headerTime, classNames?.time)}
      >
        {time}
        {statusFollowsTime && renderStatus(false)}
      </span>
    )

    const header = headerTime ? (
      <div
        data-testid="bubble-header"
        className={styles.header({
          flush,
          justify: nameShown && !headerInline ? 'between' : timeEdge,
        })}
      >
        {nameShown && headerInline && (
          <>
            <span
              className={cn(styles.headerName, classNames?.name)}
              title={nameTitle}
            >
              {name}
            </span>
            <span aria-hidden="true" className={styles.headerDot}>
              ·
            </span>
            {headerTimeNode}
          </>
        )}
        {nameShown && !headerInline && timeEdge === 'start' && (
          <>
            {headerTimeNode}
            <span
              className={cn(styles.headerName, classNames?.name)}
              title={nameTitle}
            >
              {name}
            </span>
          </>
        )}
        {nameShown && !headerInline && timeEdge === 'end' && (
          <>
            <span
              className={cn(styles.headerName, classNames?.name)}
              title={nameTitle}
            >
              {name}
            </span>
            {headerTimeNode}
          </>
        )}
        {!nameShown && headerTimeNode}
      </div>
    ) : (
      nameShown && (
        <span
          className={cn(styles.name({ flush }), classNames?.name)}
          title={nameTitle}
        >
          {name}
        </span>
      )
    )

    const reactionsNode = reactions.length > 0 && (
      <BubbleReactions
        reactions={shownReactions}
        side={side}
        overlap={reactionsOverlap}
        flush={flush}
        align={reactionsPlacement === 'bottom' ? 'side' : reactionsSide}
        edge={reactionsEdge}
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
        className={classNames?.reactions}
        variant={reactionsVariant}
        addon={buttonInReactions && reactionButtonNode}
      />
    )

    const withFloatingAvatar = (node: React.ReactNode) =>
      floatingAvatar ? (
        <div className={styles.avatarAnchor}>
          {node}
          {anchorsGroup && (
            <div
              data-testid="bubble-floating-avatar"
              className={cn(
                styles.floatingAvatar({
                  side,
                  align: tailPlacement,
                }),
                classNames?.avatar
              )}
            >
              {avatar}
            </div>
          )}
        </div>
      ) : (
        node
      )

    const content = truncatedLines ? (
      <span
        data-testid="bubble-text"
        className={styles.clampedText}
        style={{ '--bubble-lines': truncatedLines } as React.CSSProperties}
      >
        {children}
      </span>
    ) : (
      children
    )

    const body = (
      <div
        data-tail={showTail || undefined}
        className={cn(
          styles.body({
            variant,
            side,
            position,
            tail: showTail,
            tailPlacement,
            tailSpace: tailEnabled && !flush,
            insideMeta: insideTime && !truncatedLines,
            inlineMeta: insideTime && Boolean(truncatedLines),
          }),
          classNames?.body
        )}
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
            <div className={styles.inlineContent}>{content}</div>
            <div className={styles.innerActions}>{actions}</div>
          </div>
        ) : (
          content
        )}
        {insideTime && (
          <span
            data-testid="bubble-inside-meta"
            className={cn(
              styles.insideMeta({ float: !truncatedLines }),
              classNames?.meta
            )}
          >
            <span data-testid="bubble-time" className={classNames?.time}>
              {time}
            </span>
            {statusFollowsTime && renderStatus(true)}
          </span>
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
        {showTail && (
          <BubbleTail side={side} variant={variant} placement={tailPlacement} />
        )}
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
          styles.root({ side, position, flush }),
          'group/bubble',
          classNames?.root,
          className
        )}
        {...props}
      >
        {avatar && (
          <div
            aria-hidden={anchorsGroup && !floatingAvatar ? undefined : true}
            className={cn(
              styles.avatar({
                visible: anchorsGroup && !floatingAvatar,
              }),
              classNames?.avatar
            )}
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
          {header}
          {attachments}
          {reactionsEdge === 'top' && reactionsNode}
          {(children || typing) &&
            withFloatingAvatar(
              uploading && progressVariant === 'border' ? (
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
              )
            )}
          {reactionsEdge === 'bottom' && reactionsNode}
          {showMeta && (
            <div
              data-testid="bubble-meta"
              className={cn(
                styles.meta({
                  flush,
                  side,
                  align: META_ALIGN[timePlacement],
                }),
                classNames?.meta
              )}
            >
              {bottomTime && (
                <span data-testid="bubble-time" className={classNames?.time}>
                  {time}
                </span>
              )}
              {bottomStatus && renderStatus(false)}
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

        {(actionsOutside || buttonInActions) && (
          <div
            data-testid="bubble-actions"
            className={cn(
              styles.actions({ pinned: picker.open }),
              classNames?.actions
            )}
          >
            {buttonInActions && reactionButtonNode}
            {actionsOutside && actions}
          </div>
        )}
      </div>
    )
  }
)

Bubble.displayName = 'Bubble'
