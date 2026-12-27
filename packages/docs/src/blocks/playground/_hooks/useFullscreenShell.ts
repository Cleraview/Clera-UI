import type React from 'react'
import { useCallback, useEffect, useRef } from 'react'
import { focusableElements } from '@/blocks/playground/_utils/focusableElements'

interface UseFullscreenShellOptions {
  isFullscreen: boolean
  onExit: () => void
  returnFocusRef: React.RefObject<HTMLElement | null>
}

const trapTab = (event: React.KeyboardEvent<HTMLElement>) => {
  const focusables = focusableElements(event.currentTarget)
  if (!focusables.length) return
  const first = focusables[0]
  const last = focusables[focusables.length - 1]
  const active = document.activeElement
  if (event.shiftKey && active === first) {
    event.preventDefault()
    last.focus()
  } else if (!event.shiftKey && active === last) {
    event.preventDefault()
    first.focus()
  }
}

export const useFullscreenShell = (
  shellRef: React.RefObject<HTMLElement | null>,
  { isFullscreen, onExit, returnFocusRef }: UseFullscreenShellOptions
) => {
  const wasFullscreen = useRef(false)
  const latestExit = useRef(onExit)

  useEffect(() => {
    latestExit.current = onExit
  })

  useEffect(() => {
    if (!isFullscreen && !wasFullscreen.current) return
    wasFullscreen.current = isFullscreen
    const request = window.requestAnimationFrame(() => {
      if (!isFullscreen) {
        returnFocusRef.current?.focus()
        return
      }
      const shell = shellRef.current
      if (shell && !shell.contains(document.activeElement))
        focusableElements(shell)[0]?.focus()
    })
    if (!isFullscreen) return () => window.cancelAnimationFrame(request)
    const root = document.documentElement
    const previousOverflow = root.style.overflow
    root.style.overflow = 'hidden'
    return () => {
      window.cancelAnimationFrame(request)
      root.style.overflow = previousOverflow
    }
  }, [isFullscreen, returnFocusRef, shellRef])

  return useCallback(
    (event: React.KeyboardEvent<HTMLElement>) => {
      if (!isFullscreen) return
      if (!event.currentTarget.contains(event.target as Node)) return
      if (event.key === 'Escape') {
        event.preventDefault()
        latestExit.current()
        return
      }
      if (event.key === 'Tab') trapTab(event)
    },
    [isFullscreen]
  )
}
