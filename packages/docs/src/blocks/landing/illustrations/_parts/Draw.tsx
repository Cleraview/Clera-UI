import type React from 'react'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'

export const Draw: React.FC<{ d: string; at: number }> = ({ d, at }) => (
  <path
    d={d}
    pathLength={1}
    className="mp-anim mp-draw"
    style={revealDelay(at)}
  />
)
