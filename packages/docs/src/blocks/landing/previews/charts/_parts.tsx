import type React from 'react'
import { cn } from '@ui/utils/tailwind'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'

export const CATEGORICAL = [1, 2, 3, 4].map(
  step => `var(--chart-ds-categorical-${step})`
)

export const GROW = 'mp-anim mp-grow origin-bottom [transform-box:fill-box]'

export const Plot: React.FC<{
  className?: string
  children: React.ReactNode
}> = ({ className, children }) => (
  <svg
    viewBox="0 0 200 110"
    className={cn('h-28 w-52 overflow-visible', className)}
    fill="none"
    aria-hidden
  >
    {children}
  </svg>
)

export const Axis: React.FC = () => (
  <g className="stroke-(--border-color-ds-default)" strokeWidth="1">
    {[20, 50, 80].map(y => (
      <line key={y} x1="10" x2="190" y1={y} y2={y} strokeDasharray="2 3" />
    ))}
    <line x1="10" x2="190" y1="105" y2="105" />
  </g>
)

export const Path: React.FC<{
  path: string
  color: string
  at?: number
  width?: number
}> = ({ path, color, at = 0, width = 2.5 }) => (
  <path
    d={path}
    pathLength={1}
    stroke={color}
    strokeWidth={width}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="mp-anim mp-draw"
    style={revealDelay(at)}
  />
)

export const BARS = [60, 82, 45, 95, 70, 52]

export const LINE_A =
  'M10 80 C 40 70, 55 40, 80 48 S 130 85, 150 50 S 180 25, 190 22'

export const LINE_B =
  'M10 95 C 35 90, 60 75, 90 78 S 140 60, 160 66 S 185 55, 190 52'

export const DOTS = [
  [24, 80, 0],
  [40, 66, 0],
  [52, 74, 1],
  [66, 52, 0],
  [78, 60, 1],
  [92, 40, 0],
  [104, 56, 1],
  [118, 34, 0],
  [130, 46, 1],
  [146, 26, 0],
  [160, 38, 1],
  [176, 20, 0],
]
