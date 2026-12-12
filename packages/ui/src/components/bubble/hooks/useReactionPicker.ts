'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

export type BubbleReactionTrigger =
  | 'hover'
  | 'click'
  | 'longpress'
  | 'doubleclick'
  | 'manual'

export const HOVER_OPEN_DELAY = 350
export const HOVER_CLOSE_DELAY = 300
export const LONG_PRESS_DELAY = 450
export const DOUBLE_CLICK_WINDOW = 250
const MOVE_TOLERANCE = 10

const INTERACTIVE =
  'a,button,input,select,textarea,[role="button"],[role="slider"],[role="menuitem"],[contenteditable="true"]'

const isInteractive = (target: EventTarget, boundary: Element) => {
  if (!(target instanceof Element)) return false
  const hit = target.closest(INTERACTIVE)
  return Boolean(hit && hit !== boundary && boundary.contains(hit))
}

type Opener = 'hover' | 'click' | 'longpress' | 'button' | 'manual'

export type ReactionPickerAnchor = 'bubble' | 'button'

export interface UseReactionPickerOptions {
  enabled: boolean
  triggers: BubbleReactionTrigger[]
  open?: boolean
  onOpenChange?: (open: boolean) => void
  onDoubleClick?: () => void
}

export const useReactionPicker = ({
  enabled,
  triggers,
  open: openProp,
  onOpenChange,
  onDoubleClick,
}: UseReactionPickerOptions) => {
  const [openState, setOpenState] = useState(false)
  const [focusOnOpen, setFocusOnOpen] = useState(false)
  const [anchor, setAnchor] = useState<ReactionPickerAnchor>('bubble')
  const open = enabled && (openProp ?? openState)
  const opener = useRef<Opener | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const anchorRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const timers = useRef<Record<string, ReturnType<typeof setTimeout>>>({})
  const pressStart = useRef<{ x: number; y: number } | null>(null)
  const suppressClick = useRef(false)

  const has = (trigger: BubbleReactionTrigger) =>
    enabled && triggers.includes(trigger)

  const clear = (name: string) => {
    clearTimeout(timers.current[name])
    delete timers.current[name]
  }

  const setOpen = useCallback(
    (next: boolean, by: Opener = 'manual') => {
      opener.current = next ? by : null
      setFocusOnOpen(next && by === 'button')
      if (next)
        setAnchor(by === 'hover' || by === 'button' ? 'button' : 'bubble')
      setOpenState(next)
      onOpenChange?.(next)
    },
    [onOpenChange]
  )

  const close = useCallback(
    (restoreFocus = false) => {
      const byButton = opener.current === 'button'
      setOpen(false)
      if (restoreFocus && byButton) buttonRef.current?.focus()
    },
    [setOpen]
  )

  useEffect(() => {
    const pending = timers.current
    return () => Object.values(pending).forEach(clearTimeout)
  }, [])

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: PointerEvent) => {
      if (containerRef.current?.contains(event.target as Node)) return
      if (anchorRef.current?.contains(event.target as Node)) return
      if (buttonRef.current?.contains(event.target as Node)) return
      close()
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close(true)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open, close])

  const containerProps = { ref: containerRef }
  const anchorProps = { ref: anchorRef }

  const hoverProps = {
    onPointerEnter: (event: React.PointerEvent) => {
      if (!has('hover')) return
      if (event.pointerType === 'touch' || event.pointerType === 'pen') return
      clear('hoverClose')
      if (open) return
      timers.current.hoverOpen = setTimeout(
        () => setOpen(true, 'hover'),
        HOVER_OPEN_DELAY
      )
    },
    onPointerLeave: () => {
      clear('hoverOpen')
      if (!open || opener.current !== 'hover') return
      timers.current.hoverClose = setTimeout(
        () => setOpen(false),
        HOVER_CLOSE_DELAY
      )
    },
  }

  const bodyProps = {
    onPointerDown: (event: React.PointerEvent<HTMLElement>) => {
      suppressClick.current = false
      if (!has('longpress') || event.button !== 0) return
      if (isInteractive(event.target, event.currentTarget)) return
      pressStart.current = { x: event.clientX, y: event.clientY }
      clear('press')
      timers.current.press = setTimeout(() => {
        suppressClick.current = true
        clear('hoverOpen')
        setOpen(true, 'longpress')
      }, LONG_PRESS_DELAY)
    },
    onPointerMove: (event: React.PointerEvent<HTMLElement>) => {
      const start = pressStart.current
      if (!start) return
      const moved = Math.hypot(event.clientX - start.x, event.clientY - start.y)
      if (moved > MOVE_TOLERANCE) clear('press')
    },
    onPointerUp: () => {
      pressStart.current = null
      clear('press')
    },
    onPointerCancel: () => {
      pressStart.current = null
      clear('press')
    },
    onPointerLeave: () => {
      pressStart.current = null
      clear('press')
    },
    onContextMenu: (event: React.MouseEvent) => {
      if (has('longpress') && suppressClick.current) event.preventDefault()
    },
    onMouseDown: (event: React.MouseEvent) => {
      if (has('doubleclick') && event.detail > 1) event.preventDefault()
    },
    onClick: (event: React.MouseEvent<HTMLElement>) => {
      if (suppressClick.current) {
        suppressClick.current = false
        return
      }
      if (isInteractive(event.target, event.currentTarget)) return
      const double = has('doubleclick')
      const single = has('click')
      if (double && event.detail === 2) {
        clear('click')
        onDoubleClick?.()
        return
      }
      if (!single || event.detail > 2) return
      const toggle = () => (open ? close() : setOpen(true, 'click'))
      if (double && event.detail === 1) {
        clear('click')
        timers.current.click = setTimeout(toggle, DOUBLE_CLICK_WINDOW)
      } else {
        toggle()
      }
    },
  }

  const buttonProps = {
    ref: buttonRef,
    'aria-expanded': open,
    'aria-haspopup': true as const,
    ...hoverProps,
    onClick: () => {
      clear('hoverOpen')
      clear('hoverClose')
      if (open && opener.current === 'hover') {
        opener.current = 'button'
        setFocusOnOpen(true)
        return
      }
      if (open) close()
      else setOpen(true, 'button')
    },
  }

  return {
    open,
    anchor,
    focusOnOpen,
    close,
    pick: () => close(opener.current === 'button'),
    containerProps,
    anchorProps,
    bodyProps,
    buttonProps,
    hoverProps,
  }
}
