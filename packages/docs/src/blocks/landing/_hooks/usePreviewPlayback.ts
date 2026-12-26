'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '@ui/hooks/motion/use-reduced-motion'

export const PREVIEW_LOOP_MS = 2600

export const usePreviewPlayback = () => {
  const reduced = useReducedMotion()
  const [cycle, setCycle] = useState(0)
  const [playing, setPlaying] = useState(false)
  const playingRef = useRef(false)

  useEffect(() => {
    if (!playing || reduced) return
    const timer = window.setInterval(
      () => setCycle(value => value + 1),
      PREVIEW_LOOP_MS
    )
    return () => window.clearInterval(timer)
  }, [playing, reduced])

  const start = useCallback(() => {
    if (reduced || playingRef.current) return
    playingRef.current = true
    setCycle(value => value + 1)
    setPlaying(true)
  }, [reduced])

  const stop = useCallback(() => {
    playingRef.current = false
    setPlaying(false)
  }, [])

  return { playing: playing && !reduced, cycle, start, stop }
}
