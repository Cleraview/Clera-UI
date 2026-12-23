'use client'

import { forwardRef, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { cn } from '@/utils/tailwind/tailwind'
import { useReducedMotion } from '@/hooks/motion/use-reduced-motion'
import { observeResize } from '@/hooks/layout/use-element-size/observeResize'
import { styles } from './styles'

export interface RotatingTextProps extends Omit<
  React.HTMLAttributes<HTMLSpanElement>,
  'children'
> {
  words: React.ReactNode[]
  interval?: number
  duration?: number
  loop?: boolean
  playing?: boolean
  label?: string
  fit?: boolean
  align?: 'start' | 'center' | 'end'
}

export const RotatingText = forwardRef<HTMLSpanElement, RotatingTextProps>(
  (
    {
      words,
      interval = 2000,
      duration = 650,
      loop = false,
      playing = true,
      label,
      fit = false,
      align = 'start',
      className,
      style,
      ...props
    },
    ref
  ) => {
    const reduced = useReducedMotion()
    const last = words.length - 1
    const [index, setIndex] = useState(0)
    const [leaving, setLeaving] = useState<number | null>(null)
    const shown = reduced ? last : index
    const done = !loop && index >= last
    const sizers = useRef<(HTMLSpanElement | null)[]>([])
    const [width, setWidth] = useState<number>()
    const [growing, setGrowing] = useState(true)
    const measured = useRef<number>(undefined)

    useLayoutEffect(() => {
      const sizer = sizers.current[shown]
      if (!fit || !sizer) return
      const measure = () => {
        const next = sizer.getBoundingClientRect().width
        setGrowing(measured.current === undefined || next > measured.current)
        measured.current = next
        setWidth(next)
      }
      measure()
      return observeResize(sizer, measure)
    }, [fit, shown])

    useEffect(() => {
      if (!playing || reduced || done || words.length < 2) return
      const timer = setTimeout(() => {
        setLeaving(index)
        setIndex(current => (current >= last ? 0 : current + 1))
      }, interval)
      return () => clearTimeout(timer)
    }, [playing, reduced, done, index, interval, last, words.length])

    return (
      <span
        ref={ref}
        data-testid="rotating-text"
        className={cn(styles.rotating, className)}
        style={{ ['--ds-slot-duration' as string]: `${duration}ms`, ...style }}
        {...props}
      >
        <span className="sr-only">{label ?? words[last]}</span>
        <span
          aria-hidden="true"
          data-testid="rotating-text-track"
          className={cn(
            styles.rotatingTrack,
            styles.rotatingAlign[align],
            fit && styles.rotatingTrackFit,
            fit && growing && 'transition-none'
          )}
          style={fit && width !== undefined ? { width } : undefined}
        >
          {words.map((word, wordIndex) => (
            <span
              key={`sizer-${wordIndex + 1}`}
              ref={node => {
                sizers.current[wordIndex] = node
              }}
              className={fit ? styles.rotatingSizerFit : styles.rotatingSizer}
            >
              {word}
            </span>
          ))}
          <span
            key={shown}
            data-roll={!reduced && leaving !== null ? 'in' : undefined}
            data-testid="rotating-text-word"
            className={styles.rotatingWord}
          >
            {words[shown]}
          </span>
          {!reduced && leaving !== null && (
            <span
              key={`out-${leaving}-${shown}`}
              data-roll="out"
              data-testid="rotating-text-leaving"
              className={styles.rotatingWord}
              onAnimationEnd={() => setLeaving(null)}
            >
              {words[leaving]}
            </span>
          )}
        </span>
      </span>
    )
  }
)

RotatingText.displayName = 'RotatingText'
