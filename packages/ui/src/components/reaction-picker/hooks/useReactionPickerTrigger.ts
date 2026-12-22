'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { useControllableState } from '@/hooks/utilities/use-controllable-state'

export type ReactionPickerOpenOn = 'hover' | 'click' | 'longpress' | 'manual'

export const REACTION_PICKER_OPEN_DELAY = 350
export const REACTION_PICKER_CLOSE_DELAY = 300
export const REACTION_PICKER_LONG_PRESS_DELAY = 450
const MOVE_TOLERANCE = 10

type Opener = 'hover' | 'click' | 'longpress' | 'keyboard' | 'manual'

export interface UseReactionPickerTriggerOptions {
  openOn: ReactionPickerOpenOn[]
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  openDelay: number
  closeDelay: number
  openKeys: string[]
}

type Handler<E> = ((event: E) => void) | undefined

const compose =
  <E extends React.SyntheticEvent>(
    theirs: Handler<E>,
    ours: (event: E) => void
  ) =>
  (event: E) => {
    theirs?.(event)
    if (!event.defaultPrevented) ours(event)
  }

export const useReactionPickerTrigger = ({
  openOn,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  openDelay,
  closeDelay,
  openKeys,
}: UseReactionPickerTriggerOptions) => {
  const [open, setOpenState] = useControllableState({
    value: openProp,
    defaultValue: defaultOpen,
    onChange: onOpenChange,
  })
  const [focusOnOpen, setFocusOnOpen] = useState(false)
  const opener = useRef<Opener | null>(null)
  const triggerRef = useRef<HTMLElement | null>(null)
  const timers = useRef<Record<string, ReturnType<typeof setTimeout>>>({})
  const pressStart = useRef<{ x: number; y: number } | null>(null)
  const suppressClick = useRef(false)
  const has = (trigger: ReactionPickerOpenOn) => openOn.includes(trigger)

  const clear = (name: string) => {
    clearTimeout(timers.current[name])
    delete timers.current[name]
  }

  useEffect(() => {
    const pending = timers.current
    return () => Object.values(pending).forEach(clearTimeout)
  }, [])

  const setOpen = useCallback(
    (next: boolean, by: Opener = 'manual') => {
      opener.current = next ? by : null
      if (next) setFocusOnOpen(by === 'keyboard')
      setOpenState(next)
    },
    [setOpenState]
  )

  const close = useCallback(
    (restoreFocus = false) => {
      const byKeyboard = opener.current === 'keyboard'
      setOpen(false)
      if (restoreFocus || byKeyboard) triggerRef.current?.focus()
    },
    [setOpen]
  )

  const scheduleClose = () => {
    clear('hoverOpen')
    if (!open || opener.current !== 'hover') return
    clear('hoverClose')
    timers.current.hoverClose = setTimeout(() => setOpen(false), closeDelay)
  }

  const cancelClose = () => clear('hoverClose')

  const isMouse = (event: React.PointerEvent) =>
    event.pointerType !== 'touch' && event.pointerType !== 'pen'

  const triggerProps = <P extends React.HTMLAttributes<HTMLElement>>(
    props: P
  ) => ({
    'aria-haspopup': true as const,
    'aria-expanded': open,
    onPointerEnter: compose(props.onPointerEnter, event => {
      if (!has('hover') || !isMouse(event)) return
      cancelClose()
      if (open) return
      clear('hoverOpen')
      timers.current.hoverOpen = setTimeout(
        () => setOpen(true, 'hover'),
        openDelay
      )
    }),
    onPointerLeave: compose(props.onPointerLeave, () => {
      pressStart.current = null
      clear('press')
      scheduleClose()
    }),
    onPointerDown: compose(props.onPointerDown, event => {
      suppressClick.current = false
      if (!has('longpress') || event.button !== 0) return
      pressStart.current = { x: event.clientX, y: event.clientY }
      clear('press')
      timers.current.press = setTimeout(() => {
        suppressClick.current = true
        clear('hoverOpen')
        setOpen(true, 'longpress')
      }, REACTION_PICKER_LONG_PRESS_DELAY)
    }),
    onPointerMove: compose(props.onPointerMove, event => {
      const start = pressStart.current
      if (!start) return
      const moved = Math.hypot(event.clientX - start.x, event.clientY - start.y)
      if (moved > MOVE_TOLERANCE) clear('press')
    }),
    onPointerUp: compose(props.onPointerUp, () => {
      pressStart.current = null
      clear('press')
    }),
    onPointerCancel: compose(props.onPointerCancel, () => {
      pressStart.current = null
      clear('press')
    }),
    onContextMenu: compose(props.onContextMenu, event => {
      if (has('longpress') && suppressClick.current) event.preventDefault()
    }),
    onClickCapture: (event: React.MouseEvent<HTMLElement>) => {
      if (suppressClick.current) {
        suppressClick.current = false
        event.preventDefault()
        event.stopPropagation()
        return
      }
      props.onClickCapture?.(event)
    },
    onClick: compose(props.onClick, event => {
      clear('hoverOpen')
      if (!has('click')) return
      if (open && opener.current === 'hover') {
        opener.current = 'click'
        return
      }
      if (open) close()
      else setOpen(true, event.detail === 0 ? 'keyboard' : 'click')
    }),
    onKeyDown: compose(props.onKeyDown, event => {
      if (has('manual') && openOn.length === 1) return
      if (!openKeys.includes(event.key)) return
      event.preventDefault()
      setOpen(true, 'keyboard')
    }),
  })

  const contentProps = {
    onPointerEnter: cancelClose,
    onPointerLeave: scheduleClose,
  }

  const isTrigger = (target: EventTarget | null) =>
    target instanceof Node && Boolean(triggerRef.current?.contains(target))

  return {
    open,
    setOpen,
    close,
    focusOnOpen,
    triggerRef,
    triggerProps,
    contentProps,
    isTrigger,
  }
}
