import type React from 'react'
import { revealDelay } from '~/utils/motion/revealDelay'
import {
  INK,
  PALETTE,
  Sparkle,
} from '@clera/docs/blocks/landing/illustrations/_parts'
import { MenuCanvas } from '~/components/layout/menu/illustrations/MenuCanvas'

const ROWS = [
  [52, 86],
  [76, 130],
  [100, 104],
]

export const SettingsIllustration: React.FC = () => (
  <MenuCanvas>
    <g className="mp-anim mp-rise">
      <rect
        x="40"
        y="26"
        width="160"
        height="100"
        rx="26"
        fill={PALETTE.teal}
      />
      {ROWS.map(([y, knob], i) => (
        <g key={y}>
          <rect
            x="66"
            y={y - 3}
            width="108"
            height="6"
            rx="3"
            fill={INK}
            opacity="0.6"
          />
          <circle
            cx={knob}
            cy={y}
            r="9"
            fill={INK}
            className="mp-anim mp-knob-lg"
            style={revealDelay(400 + i * 150)}
          />
        </g>
      ))}
    </g>
    <circle
      cx="200"
      cy="32"
      r="16"
      fill={PALETTE.violet}
      className="mp-anim mp-rise"
      style={revealDelay(800)}
    />
    <Sparkle x={34} y={120} at={1100} />
  </MenuCanvas>
)
