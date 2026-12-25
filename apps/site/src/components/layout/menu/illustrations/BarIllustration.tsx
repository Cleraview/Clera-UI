import type React from 'react'
import { revealDelay } from '~/utils/motion/revealDelay'
import {
  INK,
  PALETTE,
  Sparkle,
} from '@clera/docs/blocks/landing/illustrations/_parts'
import { MenuCanvas } from '~/components/layout/menu/illustrations/MenuCanvas'

const BARS = [
  [84, 34],
  [104, 58],
  [124, 44],
  [144, 72],
]

export const BarIllustration: React.FC = () => (
  <MenuCanvas>
    <g className="mp-anim mp-rise">
      <rect
        x="66"
        y="22"
        width="108"
        height="108"
        rx="30"
        fill={PALETTE.teal}
      />
      {BARS.map(([x, h], i) => (
        <rect
          key={x}
          x={x}
          y={108 - h}
          width="12"
          height={h}
          rx="5"
          fill={INK}
          className="mp-anim mp-grow origin-bottom [transform-box:fill-box]"
          style={revealDelay(300 + i * 120)}
        />
      ))}
    </g>
    <circle
      cx="186"
      cy="34"
      r="14"
      fill={PALETTE.orange}
      className="mp-anim mp-rise"
      style={revealDelay(800)}
    />
    <Sparkle x={42} y={44} at={1000} />
    <Sparkle x={196} y={116} at={1150} />
  </MenuCanvas>
)
