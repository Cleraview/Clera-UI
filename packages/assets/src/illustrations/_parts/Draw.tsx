import type React from 'react'
import { revealDelay } from '@assets/utils/revealDelay'

export const Draw: React.FC<{ path: string; at: number }> = ({ path, at }) => (
  <path
    d={path}
    pathLength={1}
    className="mp-anim mp-draw"
    style={revealDelay(at)}
  />
)
