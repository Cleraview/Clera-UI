'use client'

import { type RefObject, useCallback, useEffect, useRef, useState } from 'react'
import { useInView } from '@ui/hooks/layout/use-in-view'
import { useReducedMotion } from '@ui/hooks/motion/use-reduced-motion'

export const PREVIEW_LOOP_MS = 2600

export const usePreviewPlayback = (ref: RefObject<Element | null>) => {
  const inView = useInView(ref, { once: true, threshold: 0.35 })
  const reduced = useReducedMotion()
  const [cycle, setCycle] = useState(0)
  const [looping, setLooping] = useState(false)
  const loopingRef = useRef(false)

  useEffect(() => {
    if (!looping || reduced) return
    const timer = window.setInterval(
      () => setCycle(value => value + 1),
      PREVIEW_LOOP_MS
    )
    return () => window.clearInterval(timer)
  }, [looping, reduced])

  const start = useCallback(() => {
    if (reduced || loopingRef.current) return
    loopingRef.current = true
    setCycle(value => value + 1)
    setLooping(true)
  }, [reduced])

  const stop = useCallback(() => {
    loopingRef.current = false
    setLooping(false)
  }, [])

  return { inView, cycle, start, stop }
}
