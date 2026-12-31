'use client'

import { forwardRef, useCallback, useEffect, useRef } from 'react'
import {
  useReducedMotion,
  useScrollSpy,
  type ScrollSpyProgress,
} from '@clera/ui/hooks'
import { cn } from '@clera/ui/utils'
import {
  PALETTE,
  arrivalProgress,
  colorValue,
  indicatorGeometry,
  type SectionIndicatorColor,
} from './_utils/geometry'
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
    const palette = colors.join('|')
    const lastReading = useRef<ScrollSpyProgress | null>(null)

    const draw = useCallback(
      (reading: ScrollSpyProgress) => {
        lastReading.current = reading
        const mark = indicator.current
        if (!mark) return
        const tones = palette.split('|') as SectionIndicatorColor[]
        const progress = arrivalProgress(
          reading.distanceToNext,
          window.innerHeight * zone
        )
        const { top, height, index } = indicatorGeometry(
          { index: reading.index, progress },
          PITCH,
          DOT,
          !reduced
        )
        mark.style.top = `${top}px`
        mark.style.height = `${height}px`
        mark.style.setProperty(
          '--section-indicator-color',
          colorValue(tones[index])
        )
        mark.dataset.index = String(index)
      },
      [palette, zone, reduced]
    )

    useScrollSpy(
      sections.map(section => section.target),
      { offset: `${line * 100}%`, onProgress: draw }
    )

    useEffect(() => {
      if (lastReading.current) draw(lastReading.current)
    }, [draw])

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
