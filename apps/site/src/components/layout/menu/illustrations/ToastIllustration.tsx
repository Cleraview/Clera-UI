import type React from 'react'
import { revealDelay } from '~/utils/motion/revealDelay'
import {
  INK,
  PALETTE,
  Sparkle,
} from '@clera/docs/blocks/landing/illustrations/_parts'
import { MenuCanvas } from '~/components/layout/menu/illustrations/MenuCanvas'

export const ToastIllustration: React.FC = () => (
  <MenuCanvas>
    <g className="mp-anim mp-rise" style={revealDelay(200)}>
      <rect x="36" y="48" width="168" height="54" rx="18" fill={PALETTE.blue} />
      <circle cx="64" cy="75" r="14" fill={PALETTE.orange} />
      <path
        d="M58 75 L62 79 L70 70"
        fill="none"
        stroke={INK}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        className="mp-anim mp-draw"
        style={revealDelay(700)}
      />
      <rect x="88" y="64" width="84" height="8" rx="4" fill={INK} />
      <rect
        x="88"
        y="80"
        width="52"
        height="8"
        rx="4"
        fill={INK}
        opacity="0.6"
      />
    </g>
    <Sparkle x={28} y={30} at={1000} />
    <Sparkle x={212} y={122} at={1150} />
  </MenuCanvas>
)
