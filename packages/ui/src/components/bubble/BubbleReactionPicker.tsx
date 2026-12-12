'use client'

import { useEffect, useRef } from 'react'
import { usePresence } from '@/hooks/use-presence'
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
  placement: BubbleReactionPickerPlacement
  highlight: boolean
  options: BubbleQuickReaction[]
  selected: Set<string>
  label: string
  extra?: React.ReactNode
  focusOnOpen: boolean
  onPick: (emoji: string) => void
  onPointerEnter?: (event: React.PointerEvent) => void
  onPointerLeave?: (event: React.PointerEvent) => void
}

const STAGGER = 30

export const BubbleReactionPicker = ({
  id,
  open,
  side,
  anchor,
  placement,
  highlight,
  options,
  selected,
  label,
  extra,
  focusOnOpen,
  onPick,
  onPointerEnter,
  onPointerLeave,
}: BubbleReactionPickerProps) => {
  const presence = usePresence(open, { timeout: 400 })
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (open && focusOnOpen) ref.current?.querySelector('button')?.focus()
  }, [open, focusOnOpen])

  if (!presence.mounted) return null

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
    <div
      ref={ref}
      id={id}
      role="toolbar"
      aria-label={label}
      aria-orientation="horizontal"
      data-testid="bubble-reaction-picker"
      data-placement={placement}
      data-anchor={anchor}
      className={styles.picker({ side, placement, anchor })}
      onKeyDown={onKeyDown}
      onPointerEnter={onPointerEnter}
      onPointerLeave={onPointerLeave}
      {...presence.props}
    >
      {options.map((option, index) => {
        const isSelected = highlight && selected.has(option.emoji)
        return (
          <button
            key={option.emoji}
            type="button"
            aria-label={option.label ?? option.emoji}
            aria-pressed={highlight ? isSelected : undefined}
            tabIndex={presence.state === 'exiting' ? -1 : undefined}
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
    </div>
  )
}
