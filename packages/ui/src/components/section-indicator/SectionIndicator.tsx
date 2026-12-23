'use client'

import { forwardRef, useEffect, useRef } from 'react'
import { cn } from '@/utils/tailwind/tailwind'
import { useReducedMotion } from '@/hooks/motion/use-reduced-motion'
import {
  PALETTE,
  colorValue,
  indicatorGeometry,
  readProgress,
  type SectionIndicatorColor,
} from './geometry'
import { styles } from './styles'

export interface SectionIndicatorSection {
  target: string
  color?: SectionIndicatorColor
}

export interface SectionIndicatorProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  'children'
> {
  sections: SectionIndicatorSection[]
  side?: 'left' | 'right'
  line?: number
  zone?: number
}

const DOT = 12
const PITCH = 36

export const SectionIndicator = forwardRef<
  HTMLDivElement,
  SectionIndicatorProps
>(
  (
    { sections, side = 'left', line = 0.5, zone = 0.35, className, ...props },
    ref
  ) => {
    const reduced = useReducedMotion()
    const indicator = useRef<HTMLSpanElement>(null)
    const colors = sections.map(
      (section, index) => section.color ?? PALETTE[index % PALETTE.length]
    )
    const key = sections.map(section => section.target).join('|')
    const palette = colors.join('|')

    useEffect(() => {
      const mark = indicator.current
      if (!mark) return
      const targets = key.split('|')
      const tones = palette.split('|') as SectionIndicatorColor[]
      let frame = 0
      let pending = false

      const update = () => {
        pending = false
        const tops = targets.map(
          id =>
            document.getElementById(id)?.getBoundingClientRect().top ??
            Number.POSITIVE_INFINITY
        )
        const height = window.innerHeight
        const progress = readProgress(tops, height * line, height * zone)
        const geometry = indicatorGeometry(progress, PITCH, DOT, !reduced)
        mark.style.top = `${geometry.top}px`
        mark.style.height = `${geometry.height}px`
        mark.style.setProperty(
          '--section-indicator-color',
          colorValue(tones[geometry.index])
        )
        mark.dataset.index = String(geometry.index)
      }
      const schedule = () => {
        if (pending) return
        pending = true
        frame = requestAnimationFrame(update)
      }

      update()
      window.addEventListener('scroll', schedule, { passive: true })
      window.addEventListener('resize', schedule)
      return () => {
        cancelAnimationFrame(frame)
        window.removeEventListener('scroll', schedule)
        window.removeEventListener('resize', schedule)
      }
    }, [key, palette, line, zone, reduced])

    return (
      <div
        ref={ref}
        aria-hidden
        data-testid="section-indicator"
        className={cn(styles.root({ side }), className)}
        {...props}
      >
        <div className={styles.track}>
          <div className={styles.dots}>
            {sections.map(section => (
              <span key={section.target} className={styles.dot} />
            ))}
          </div>
          <span
            ref={indicator}
            data-testid="section-indicator-mark"
            className={cn(styles.mark, reduced && styles.markInstant)}
            style={{ top: 0, height: DOT }}
          />
        </div>
      </div>
    )
  }
)

SectionIndicator.displayName = 'SectionIndicator'
