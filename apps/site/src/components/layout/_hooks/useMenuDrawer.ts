'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '@clera/ui'

export const MENU_EXIT_DELAY = 300

export const useMenuDrawer = () => {
  const [open, setOpen] = useState(false)
  const [closing, setClosing] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const reduced = useReducedMotion()

  useEffect(() => () => clearTimeout(timer.current), [])

  const show = useCallback(() => {
    clearTimeout(timer.current)
    setClosing(false)
    setOpen(true)
  }, [])

  const close = useCallback(() => {
    clearTimeout(timer.current)
    if (reduced) {
      setClosing(false)
      setOpen(false)
      return
    }
    setClosing(true)
    timer.current = setTimeout(() => {
      setOpen(false)
      setClosing(false)
    }, MENU_EXIT_DELAY)
  }, [reduced])

  return { open, closing, visible: open && !closing, show, close }
}
