import type React from 'react'
import { revealDelay } from '~/utils/motion/revealDelay'
import {
  INK,
  PALETTE,
  Sparkle,
} from '@clera/docs/blocks/landing/illustrations/_parts'
import { MenuCanvas } from '~/components/layout/menu/illustrations/MenuCanvas'

const LINES = [92, 72, 84, 48]

export const StreamIllustration: React.FC = () => (
  <MenuCanvas>
    <g className="mp-anim mp-rise">
      <rect
        x="44"
        y="24"
        width="136"
        height="104"
        rx="28"
        fill={PALETTE.violet}
      />
      {LINES.map((w, i) => (
        <rect
          key={i}
          x="66"
          y={46 + i * 16}
          width={w}
          height="8"
          rx="4"
          fill={INK}
          className="mp-anim mp-stream origin-left [transform-box:fill-box]"
          style={revealDelay(300 + i * 300)}
        />
      ))}
    </g>
    <path
      d="M196 30 Q198 44 210 46 Q198 48 196 62 Q194 48 182 46 Q194 44 196 30 Z"
      fill={PALETTE.orange}
      className="mp-anim mp-rise"
      style={revealDelay(900)}
    />
    <Sparkle x={30} y={112} at={1500} />
  </MenuCanvas>
)
