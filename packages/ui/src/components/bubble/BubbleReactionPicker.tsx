'use client'

import { useEffect, useRef } from 'react'
import { Popover, type PopoverAlign } from '@/components/popover'
import { styles } from './styles'

export interface BubbleQuickReaction {
  emoji: string
  label?: string
}

export const DEFAULT_QUICK_REACTIONS: BubbleQuickReaction[] = [
  { emoji: '👍', label: 'Like' },
  { emoji: '❤️', label: 'Love' },
  { emoji: '😂', label: 'Haha' },
  { emoji: '😮', label: 'Wow' },
  { emoji: '😢', label: 'Sad' },
  { emoji: '🙏', label: 'Thanks' },
]

export const toQuickReaction = (
  option: string | BubbleQuickReaction
): BubbleQuickReaction =>
  typeof option === 'string' ? { emoji: option } : option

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
  focusOnOpen: boolean
  onPick: (emoji: string) => void
  onClose: (restoreFocus: boolean) => void
  isInside: (target: EventTarget | null) => boolean
  onPointerEnter?: (event: React.PointerEvent) => void
  onPointerLeave?: (event: React.PointerEvent) => void
}

const STAGGER = 30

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
  focusOnOpen,
  onPick,
  onClose,
  isInside,
  onPointerEnter,
  onPointerLeave,
}: BubbleReactionPickerProps) => {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (open && focusOnOpen) ref.current?.querySelector('button')?.focus()
  }, [open, focusOnOpen])

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const buttons = Array.from(
      event.currentTarget.querySelectorAll<HTMLElement>('button')
    )
    const current = buttons.indexOf(document.activeElement as HTMLElement)
    const move: Record<string, number> = {
      ArrowRight: current + 1,
      ArrowLeft: current - 1,
      Home: 0,
      End: buttons.length - 1,
    }
    if (!(event.key in move)) return
    event.preventDefault()
    const next = (move[event.key] + buttons.length) % buttons.length
    buttons[next]?.focus()
  }

  return (
    <Popover
      ref={ref}
      open={open}
      onOpenChange={next => {
        if (!next) onClose(false)
      }}
      anchor={anchorRef}
      side={placement}
      align={alignFor(anchor, placement, side)}
      sideOffset={4}
      padding="none"
      radius="full"
      id={id}
      role="toolbar"
      aria-label={label}
      aria-orientation="horizontal"
      data-testid="bubble-reaction-picker"
      data-placement={placement}
      data-anchor={anchor}
      className={styles.picker}
      onKeyDown={onKeyDown}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      onOpenAutoFocus={event => {
        if (!focusOnOpen) event.preventDefault()
      }}
      onCloseAutoFocus={event => event.preventDefault()}
      onEscapeKeyDown={event => {
        event.preventDefault()
        onClose(true)
      }}
      onInteractOutside={event => {
        if (isInside(event.target)) event.preventDefault()
      }}
    >
      {options.map((option, index) => {
        const isSelected = highlight && selected.has(option.emoji)
        return (
          <button
            key={option.emoji}
            type="button"
            aria-label={option.label ?? option.emoji}
            aria-pressed={highlight ? isSelected : undefined}
            className={styles.pickerOption({ selected: isSelected })}
            style={{ animationDelay: `${index * STAGGER}ms` }}
            onClick={() => onPick(option.emoji)}
          >
            <span aria-hidden="true" className={styles.pickerEmoji}>
              {option.emoji}
            </span>
          </button>
        )
      })}
      {extra}
    </Popover>
  )
}
