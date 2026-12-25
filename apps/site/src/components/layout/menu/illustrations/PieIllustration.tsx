import type React from 'react'
import { revealDelay } from '~/utils/motion/revealDelay'
import {
  PALETTE,
  Sparkle,
} from '@clera/docs/blocks/landing/illustrations/_parts'
import { MenuCanvas } from '~/components/layout/menu/illustrations/MenuCanvas'

export const PieIllustration: React.FC = () => (
  <MenuCanvas>
    <g className="mp-anim mp-rise">
      <circle
        cx="112"
        cy="75"
        r="40"
        fill="none"
        stroke={PALETTE.orange}
        strokeWidth="24"
      />
      <circle
        cx="112"
        cy="75"
        r="40"
        fill="none"
        stroke={PALETTE.violet}
        strokeWidth="24"
        pathLength={1}
        className="mp-anim mp-draw"
        style={{ strokeDasharray: '0.35 1', ...revealDelay(400) }}
      />
    </g>
    <rect
      x="160"
      y="88"
      width="40"
      height="40"
      rx="12"
      fill={PALETTE.teal}
      className="mp-anim mp-rise"
      style={revealDelay(700)}
    />
    <Sparkle x={182} y={40} at={1100} />
    <Sparkle x={44} y={118} at={1250} />
  </MenuCanvas>
)
