'use client'

import type { PopoverAlign } from '@/components/popover'
import {
  DEFAULT_REACTIONS,
  ReactionPicker,
  toReactionOption,
  type ReactionPickerAnimation,
  type ReactionPickerHoverEffect,
  type ReactionPickerOption,
  type ReactionPickerSize,
  type ReactionPickerTooltip,
} from '@/components/reaction-picker'
import type { BubbleReactionAppearance } from './reactionUtils'

export type BubbleQuickReaction = ReactionPickerOption &
  BubbleReactionAppearance

export const DEFAULT_QUICK_REACTIONS = DEFAULT_REACTIONS

export const toQuickReaction = (
  option: string | BubbleQuickReaction
): BubbleQuickReaction => toReactionOption(option)

export type BubbleReactionPickerPlacement = 'top' | 'bottom' | 'left' | 'right'

export interface BubbleReactionPickerProps {
  id: string
  open: boolean
  side: 'start' | 'end'
  anchor: 'bubble' | 'button'
  anchorRef: React.RefObject<HTMLElement | null>
  placement: BubbleReactionPickerPlacement
  highlight: boolean
  options: BubbleQuickReaction[]
  selected: Set<string>
  label: string
  extra?: React.ReactNode
  size?: ReactionPickerSize
  animation?: ReactionPickerAnimation
  hoverEffect?: ReactionPickerHoverEffect
  tooltip?: ReactionPickerTooltip
  focusOnOpen: boolean
  onPick: (emoji: string) => void
  onClose: (restoreFocus: boolean) => void
  isInside: (target: EventTarget | null) => boolean
  onPointerEnter?: (event: React.PointerEvent) => void
  onPointerLeave?: (event: React.PointerEvent) => void
}

const alignFor = (
  anchor: 'bubble' | 'button',
  placement: BubbleReactionPickerPlacement,
  side: 'start' | 'end'
): PopoverAlign => {
  if (anchor === 'button') return 'center'
  if (placement === 'left' || placement === 'right') return 'center'
  return side === 'end' ? 'end' : 'start'
}

export const BubbleReactionPicker = ({
  id,
  open,
  side,
  anchor,
  anchorRef,
  placement,
  highlight,
  options,
  selected,
  label,
  extra,
  size,
  animation,
  hoverEffect,
  tooltip,
  focusOnOpen,
  onPick,
  onClose,
  isInside,
  onPointerEnter,
  onPointerLeave,
}: BubbleReactionPickerProps) => (
  <ReactionPicker
    id={id}
    open={open}
    onOpenChange={next => {
      if (!next) onClose(false)
    }}
    openOn="manual"
    anchor={anchorRef}
    side={placement}
    align={alignFor(anchor, placement, side)}
    options={options}
    selected={highlight ? selected : undefined}
    label={label}
    extra={extra}
    size={size}
    animation={animation}
    hoverEffect={hoverEffect}
    tooltip={tooltip}
    focusOnOpen={focusOnOpen}
    closeOnPick={false}
    onPick={onPick}
    data-testid="bubble-reaction-picker"
    data-placement={placement}
    data-anchor={anchor}
    onPointerEnter={onPointerEnter}
    onPointerLeave={onPointerLeave}
    onEscapeKeyDown={event => {
      event.preventDefault()
      onClose(true)
    }}
    onInteractOutside={event => {
      if (isInside(event.target)) event.preventDefault()
    }}
  />
)
