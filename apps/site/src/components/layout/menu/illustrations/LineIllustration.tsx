import type React from 'react'
import { revealDelay } from '~/utils/motion/revealDelay'
import {
  INK,
  PALETTE,
  Sparkle,
} from '@clera/docs/blocks/landing/illustrations/_parts'
import { MenuCanvas } from '~/components/layout/menu/illustrations/MenuCanvas'

const LINE = 'M78 98 L100 78 L122 88 L160 52'

export const LineIllustration: React.FC = () => (
  <MenuCanvas>
    <g className="mp-anim mp-rise">
      <rect
        x="62"
        y="22"
        width="116"
        height="106"
        rx="30"
        fill={PALETTE.violet}
      />
      <path
        d={LINE}
        fill="none"
        stroke={INK}
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        className="mp-anim mp-draw"
        style={revealDelay(400)}
      />
      <circle
        cx="160"
        cy="52"
        r="9"
        fill={PALETTE.orange}
        stroke={INK}
        strokeWidth="3"
        className="mp-anim mp-fade"
        style={revealDelay(1000)}
      />
    </g>
    <Sparkle x={40} y={110} at={1100} />
    <Sparkle x={200} y={36} at={1250} />
  </MenuCanvas>
)
