'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../use-reduced-motion'

export type PresenceState = 'entering' | 'entered' | 'exiting'

export interface PresenceProps {
  'data-state': PresenceState
  onAnimationEnd: (event: React.AnimationEvent<HTMLElement>) => void
}

export interface UsePresenceOptions {
  appear?: boolean
  timeout?: number
  onExited?: () => void
}

export interface UsePresenceResult {
  mounted: boolean
  state: PresenceState
  props: PresenceProps
}

export const DEFAULT_PRESENCE_TIMEOUT = 600

export const usePresence = (
  present: boolean,
  {
    appear = true,
    timeout = DEFAULT_PRESENCE_TIMEOUT,
    onExited,
  }: UsePresenceOptions = {}
): UsePresenceResult => {
  const reduced = useReducedMotion()
  const [mounted, setMounted] = useState(present)
  const [state, setState] = useState<PresenceState>(
    present && appear ? 'entering' : 'entered'
  )
  const [last, setLast] = useState(present)
  const onExitedRef = useRef(onExited)

  useEffect(() => {
    onExitedRef.current = onExited
  })

  if (present !== last) {
    setLast(present)
    if (present) {
      setMounted(true)
      setState('entering')
    } else if (mounted) {
      setState('exiting')
    }
  }

  const settle = useCallback((from: PresenceState) => {
    if (from === 'entering') {
      setState(current => (current === 'entering' ? 'entered' : current))
    } else if (from === 'exiting') {
      setMounted(false)
      setState('entered')
      onExitedRef.current?.()
    }
  }, [])

  const wait = reduced ? 0 : timeout

  useEffect(() => {
    if (state === 'entered') return
    const id = setTimeout(() => settle(state), wait)
    return () => clearTimeout(id)
  }, [state, wait, settle])

  const onAnimationEnd = useCallback(
    (event: React.AnimationEvent<HTMLElement>) => {
      if (event.target !== event.currentTarget) return
      settle(state)
    },
    [settle, state]
  )

  return {
    mounted,
    state,
    props: { 'data-state': state, onAnimationEnd },
  }
}
