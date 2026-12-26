import type React from 'react'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'

export const SWAP_AT = 700

export const Swap: React.FC<{ from: string; to: string }> = ({ from, to }) => (
  <span className="inline-grid rounded-md bg-ds-selected px-1.5 py-0.5 font-semibold text-ds-selected">
    <span
      className="mp-anim mp-out [grid-area:1/1]"
      style={revealDelay(SWAP_AT)}
    >
      {from}
    </span>
    <span
      className="mp-anim mp-fade [grid-area:1/1]"
      style={revealDelay(SWAP_AT + 250)}
    >
      {to}
    </span>
  </span>
)
