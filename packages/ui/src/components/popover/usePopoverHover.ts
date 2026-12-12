'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

export type PopoverOpenOn = 'click' | 'hover'

export const DEFAULT_OPEN_DELAY = 200
export const DEFAULT_CLOSE_DELAY = 300

interface UsePopoverHoverOptions {
  openOn: PopoverOpenOn
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  openDelay: number
  closeDelay: number
}

const isMouse = (event: React.PointerEvent) => event.pointerType === 'mouse'

export const usePopoverHover = ({
  openOn,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  openDelay,
  closeDelay,
}: UsePopoverHoverOptions) => {
  const [openState, setOpenState] = useState(defaultOpen)
  const open = openProp ?? openState
  const byHover = useRef(false)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const hover = openOn === 'hover'

  useEffect(() => () => clearTimeout(timer.current), [])

  const setOpen = useCallback(
    (next: boolean) => {
      if (!next) byHover.current = false
      if (openProp === undefined) setOpenState(next)
      onOpenChange?.(next)
    },
    [openProp, onOpenChange]
  )

  const scheduleClose = () => {
    clearTimeout(timer.current)
    if (!open || !byHover.current) return
    timer.current = setTimeout(() => setOpen(false), closeDelay)
  }

  const triggerProps = hover
    ? {
        onPointerEnter: (event: React.PointerEvent) => {
          if (!isMouse(event)) return
          clearTimeout(timer.current)
          if (open) return
          timer.current = setTimeout(() => {
            byHover.current = true
            setOpen(true)
          }, openDelay)
        },
        onPointerLeave: (event: React.PointerEvent) => {
          if (isMouse(event)) scheduleClose()
        },
        onClick: (event: React.MouseEvent) => {
          clearTimeout(timer.current)
          if (open && byHover.current) {
            byHover.current = false
            event.preventDefault()
          }
        },
      }
    : {}

  const contentProps = hover
    ? {
        onPointerEnter: (event: React.PointerEvent) => {
          if (isMouse(event)) clearTimeout(timer.current)
        },
        onPointerLeave: (event: React.PointerEvent) => {
          if (isMouse(event)) scheduleClose()
        },
      }
    : {}

  return {
    open,
    setOpen,
    openedByHover: () => byHover.current,
    triggerProps,
    contentProps,
  }
}
