import type React from 'react'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { INK } from '@/blocks/landing/illustrations/_parts/palette'

export interface TileProps {
  x: number
  y: number
  size: number
  fill: string
  at: number
  children: React.ReactNode
}

export const Tile: React.FC<TileProps> = ({
  x,
  y,
  size,
  fill,
  at,
  children,
}) => (
  <g transform={`translate(${x} ${y})`}>
    <g className="mp-anim mp-rise" style={revealDelay(at)}>
      <rect width={size} height={size} rx={size * 0.28} fill={fill} />
      <g
        fill="none"
        stroke={INK}
        strokeWidth={4 / (size / 100)}
        strokeLinecap="round"
        strokeLinejoin="round"
        transform={`translate(${size / 2 - 30 * (size / 100)} ${size / 2 - 30 * (size / 100)}) scale(${size / 100})`}
      >
        {children}
      </g>
    </g>
  </g>
)
