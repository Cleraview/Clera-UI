'use client'

import { useRef } from 'react'
import type React from 'react'
import { useInView } from '@clera/ui'

const RIBBONS = [
  'M380 -90 C 600 110, 800 320, 790 440 C 780 535, 660 530, 560 470 C 460 410, 330 450, 240 690',
  'M180 -120 C 300 100, 660 190, 980 20',
]

const COLORS = [
  'var(--chart-ds-categorical-3)',
  'var(--chart-ds-categorical-4)',
  'var(--chart-ds-categorical-2)',
  'var(--chart-ds-categorical-1)',
]

export const AiRibbons: React.FC = () => {
  const ref = useRef<SVGSVGElement>(null)
  const visible = useInView(ref)

  return (
    <svg
      ref={ref}
      data-visible={visible || undefined}
      aria-hidden
      focusable="false"
      viewBox="0 0 900 600"
      preserveAspectRatio="xMaxYMid slice"
      className="ai-ribbon pointer-events-none absolute max-md:hidden inset-x-0 bottom-0 h-56 w-full lg:inset-y-0 lg:right-0 lg:left-1/2 lg:h-full lg:w-1/2 lg:[mask-image:linear-gradient(to_right,transparent,black_25%)]"
    >
      {RIBBONS.map((path, ribbon) =>
        COLORS.map((color, index) => (
          <path
            key={`${path}-${color}`}
            className={ribbon === 1 ? 'max-lg:hidden' : undefined}
            d={path}
            pathLength={100}
            fill="none"
            stroke={color}
            strokeWidth={90}
            strokeDasharray="25.4 74.6"
            strokeDashoffset={-index * 25}
            style={
              { '--ribbon-offset': `${-index * 25}px` } as React.CSSProperties
            }
          />
        ))
      )}
    </svg>
  )
}
