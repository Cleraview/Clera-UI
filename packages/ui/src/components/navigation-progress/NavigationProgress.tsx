'use client'

import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import * as ProgressPrimitive from '@radix-ui/react-progress'
import { type VariantProps } from 'class-variance-authority'
import { useReducedMotion } from '@/hooks'
import { cn } from '@/utils/tailwind/tailwind'
import { ProgressCircle } from '../progress'
import { isNavigationClick, watchUrl } from './detect'
import { navigationProgress, navigationStore } from './store'
import { useNavigationProgress } from './useNavigationProgress'
import { styles } from './styles'

export type NavigationProgressVariant = NonNullable<
  VariantProps<typeof styles.bar>['variant']
>
export type NavigationProgressSize = NonNullable<
  VariantProps<typeof styles.root>['size']
>
export type NavigationProgressStrategy = NonNullable<
  VariantProps<typeof styles.root>['strategy']
>
export type NavigationProgressPlacement = NonNullable<
  VariantProps<typeof styles.root>['placement']
>

export interface NavigationProgressProps {
  active?: boolean
  auto?: boolean
  variant?: NavigationProgressVariant
  size?: NavigationProgressSize
  strategy?: NavigationProgressStrategy
  placement?: NavigationProgressPlacement
  glow?: boolean
  spinner?: boolean
  delay?: number
  minDuration?: number
  timeout?: number
  label?: string
  className?: string
}

const START_VALUE = 12
const TRICKLE_LIMIT = 92
const TRICKLE_RATE = 0.12
const TRICKLE_INTERVAL = 400
const COMPLETE_HOLD = 200
const FADE_DURATION = 300

type Phase = 'hidden' | 'running' | 'fading'

export const NavigationProgress = ({
  active,
  auto = true,
  variant = 'primary',
  size = 'md',
  strategy = 'fixed',
  placement = 'top',
  glow = true,
  spinner = false,
  delay = 150,
  minDuration = 300,
  timeout = 10000,
  label = 'Loading page',
  className,
}: NavigationProgressProps) => {
  const store = useNavigationProgress()
  const reducedMotion = useReducedMotion()
  const controlled = active !== undefined
  const running = controlled ? active : store.active
  const [phase, setPhase] = useState<Phase>('hidden')
  const [value, setValue] = useState(0)
  const shownAt = useRef(0)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])
  const trickle = useRef<ReturnType<typeof setInterval> | null>(null)
  const phaseRef = useRef<Phase>('hidden')

  const updatePhase = (next: Phase) => {
    phaseRef.current = next
    setPhase(next)
  }

  useEffect(() => {
    if (controlled || typeof window === 'undefined') return
    const onPageHide = () => navigationProgress.reset()
    window.addEventListener('pagehide', onPageHide)
    return () => window.removeEventListener('pagehide', onPageHide)
  }, [controlled])

  useEffect(() => {
    if (!auto || controlled || typeof window === 'undefined') return
    let finishClick: (() => void) | null = null
    let safety: ReturnType<typeof setTimeout> | null = null
    const settle = () => {
      if (safety) clearTimeout(safety)
      safety = null
      finishClick?.()
      finishClick = null
    }
    const onClick = (event: MouseEvent) => {
      if (!isNavigationClick(event, window.location)) return
      settle()
      finishClick = navigationProgress.start()
      safety = setTimeout(settle, timeout)
    }
    const stopWatching = watchUrl(() => {
      settle()
      navigationStore.finishNavigations()
    })
    document.addEventListener('click', onClick, true)
    return () => {
      document.removeEventListener('click', onClick, true)
      stopWatching()
      settle()
    }
  }, [auto, controlled, timeout])

  useEffect(() => {
    const clearTimers = () => {
      timers.current.forEach(clearTimeout)
      timers.current = []
    }
    const stopTrickle = () => {
      if (trickle.current) clearInterval(trickle.current)
      trickle.current = null
    }
    const later = (fn: () => void, ms: number) => {
      timers.current.push(setTimeout(fn, ms))
    }

    clearTimers()

    if (running) {
      const show = () => {
        if (phaseRef.current !== 'running') {
          shownAt.current = Date.now()
          setValue(START_VALUE)
        }
        updatePhase('running')
        if (reducedMotion) return
        stopTrickle()
        trickle.current = setInterval(() => {
          setValue(v => v + (TRICKLE_LIMIT - v) * TRICKLE_RATE)
        }, TRICKLE_INTERVAL)
      }
      if (phaseRef.current === 'hidden') later(show, delay)
      else show()
      return clearTimers
    }

    stopTrickle()
    if (phaseRef.current !== 'running') return clearTimers
    const remaining = Math.max(minDuration - (Date.now() - shownAt.current), 0)
    later(() => {
      setValue(100)
      later(() => {
        updatePhase('fading')
        later(() => {
          updatePhase('hidden')
          setValue(0)
        }, FADE_DURATION)
      }, COMPLETE_HOLD)
    }, remaining)
    return clearTimers
  }, [running, delay, minDuration, reducedMotion])

  useEffect(
    () => () => {
      timers.current.forEach(clearTimeout)
      if (trickle.current) clearInterval(trickle.current)
    },
    []
  )

  if (phase === 'hidden' || typeof document === 'undefined') return null

  const shown = reducedMotion ? 100 : value
  const bar = (
    <ProgressPrimitive.Root
      value={null}
      aria-label={label}
      data-testid="navigation-progress"
      className={cn(
        styles.root({
          strategy,
          placement,
          size,
          fading: phase === 'fading',
        }),
        className
      )}
    >
      <ProgressPrimitive.Indicator
        data-testid="navigation-progress-bar"
        data-value={Math.round(shown)}
        className={styles.bar({ variant })}
        style={{ width: `${shown}%` }}
      >
        {glow && (
          <span
            data-testid="navigation-progress-glow"
            className={styles.glow({ variant, placement })}
          />
        )}
      </ProgressPrimitive.Indicator>
      {spinner && (
        <ProgressCircle
          aria-hidden
          size="xs"
          thickness={2}
          variant={variant}
          className={styles.spinner({ placement })}
          data-testid="navigation-progress-spinner"
        />
      )}
    </ProgressPrimitive.Root>
  )

  return strategy === 'fixed' ? createPortal(bar, document.body) : bar
}

NavigationProgress.displayName = 'NavigationProgress'
