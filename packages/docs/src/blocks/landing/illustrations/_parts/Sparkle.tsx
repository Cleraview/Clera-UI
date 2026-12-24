import type React from 'react'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'

export const Sparkle: React.FC<{ x: number; y: number; at: number }> = ({
  x,
  y,
  at,
}) => (
  <path
    d={`M${x} ${y - 7} V${y + 7} M${x - 7} ${y} H${x + 7}`}
    stroke="var(--text-color-ds-subtle)"
    strokeWidth="3"
    strokeLinecap="round"
    className="mp-anim mp-fade"
    style={revealDelay(at)}
  />
)
