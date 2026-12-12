'use client'

import { forwardRef } from 'react'
import { cn } from '@/utils/tailwind/tailwind'
import { styles } from './styles'

export const BURST_COLORS = [
  'var(--background-color-ds-destructive-bold)',
  'var(--background-color-ds-warning-bold)',
  'var(--background-color-ds-primary-bold)',
  'var(--background-color-ds-success-bold)',
  'var(--background-color-ds-info-bold)',
]

export interface BurstProps extends Omit<
  React.HTMLAttributes<HTMLSpanElement>,
  'children'
> {
  particles?: number
  distance?: number
  colors?: string[]
  ring?: boolean
}

export const Burst = forwardRef<HTMLSpanElement, BurstProps>(
  (
    {
      particles = 8,
      distance = 16,
      colors = BURST_COLORS,
      ring = true,
      className,
      style,
      ...props
    },
    ref
  ) => (
    <span
      ref={ref}
      aria-hidden="true"
      data-testid="burst"
      className={cn(styles.burst, className)}
      style={{ ['--ds-burst-distance' as string]: `${distance}px`, ...style }}
      {...props}
    >
      {ring && (
        <span
          data-testid="burst-ring"
          className={styles.burstRing}
          style={{ color: colors[0] }}
        />
      )}
      {Array.from({ length: particles }, (_, index) => (
        <span
          key={index}
          data-testid="burst-particle"
          className={styles.burstDot}
          style={{
            background: colors[index % colors.length],
            ['--ds-burst-angle' as string]: `${(360 / particles) * index}deg`,
          }}
        />
      ))}
    </span>
  )
)

Burst.displayName = 'Burst'
