import type React from 'react'
import { useCallback, useEffect, useRef } from 'react'
import {
  playgroundShortcut,
  type PlaygroundShortcut,
} from '@/blocks/playground/_utils/playgroundShortcut'

export const usePlaygroundShortcuts = (
  handlers: Record<PlaygroundShortcut, () => void>
) => {
  const latest = useRef(handlers)
  useEffect(() => {
    latest.current = handlers
  })
  return useCallback((event: React.KeyboardEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.target as Node)) return
    const shortcut = playgroundShortcut(event)
    if (!shortcut) return
    event.preventDefault()
    latest.current[shortcut]()
  }, [])
}
