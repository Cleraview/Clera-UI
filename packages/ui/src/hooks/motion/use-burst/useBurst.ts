'use client'

import { useCallback, useEffect, useState } from 'react'
import { useReducedMotion } from '../use-reduced-motion'

export interface UseBurstOptions {
  duration?: number
}

export interface UseBurstResult<K extends string> {
  count: number
  kind: K | undefined
  playing: boolean
  fire: (kind?: K) => void
}

export const DEFAULT_BURST_DURATION = 700

export const useBurst = <K extends string = string>({
  duration = DEFAULT_BURST_DURATION,
}: UseBurstOptions = {}): UseBurstResult<K> => {
  const reduced = useReducedMotion()
  const [burst, setBurst] = useState<{
    count: number
    kind: K | undefined
    playing: boolean
  }>({ count: 0, kind: undefined, playing: false })

  const fire = useCallback(
    (kind?: K) => {
      if (reduced) return
      setBurst(current => ({ count: current.count + 1, kind, playing: true }))
    },
    [reduced]
  )

  useEffect(() => {
    if (!burst.playing) return
    const id = setTimeout(
      () => setBurst(current => ({ ...current, playing: false })),
      duration
    )
    return () => clearTimeout(id)
  }, [burst.count, burst.playing, duration])

  return { ...burst, fire }
}
