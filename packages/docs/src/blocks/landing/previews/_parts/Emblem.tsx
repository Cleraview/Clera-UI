import React from 'react'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Stage } from '@/blocks/landing/previews/_parts/Stage'

export const VIOLET = 'var(--background-color-ds-accent-violet-bolder)'
export const ORANGE = 'var(--background-color-ds-accent-orange-bolder)'
export const TEAL = 'var(--background-color-ds-accent-teal-bolder)'
export const BLUE = 'var(--background-color-ds-accent-blue-bolder)'
export const GAP = 'var(--background-color-ds-elevation-surface-sunken)'

export const Emblem: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <Stage>
    <svg viewBox="0 0 120 96" className="h-24 w-30" aria-hidden>
      <g stroke={GAP} strokeWidth="4" paintOrder="stroke">
        {children}
      </g>
    </svg>
  </Stage>
)

export const rise = (at: number) => ({
  className: 'mp-anim mp-rise',
  style: revealDelay(at),
})
