import type React from 'react'
import { revealDelay } from '~/utils/motion/revealDelay'
import {
  INK,
  PALETTE,
  Sparkle,
} from '@clera/docs/blocks/landing/illustrations/_parts'
import { MenuCanvas } from '~/components/layout/menu/illustrations/MenuCanvas'

export const SwitchIllustration: React.FC = () => (
  <MenuCanvas>
    <g className="mp-anim mp-rise">
      <rect x="50" y="42" width="120" height="58" rx="29" fill={PALETTE.teal} />
      <circle
        cx="141"
        cy="71"
        r="21"
        fill={INK}
        className="mp-anim mp-knob-lg"
        style={revealDelay(500)}
      />
    </g>
    <g className="mp-anim mp-rise" style={revealDelay(900)}>
      <circle cx="74" cy="110" r="20" fill={PALETTE.orange} />
      <path
        d="M65 110 L71 116 L83 103"
        fill="none"
        stroke={INK}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        className="mp-anim mp-draw"
        style={revealDelay(1100)}
      />
    </g>
    <Sparkle x={196} y={36} at={1200} />
    <Sparkle x={200} y={112} at={1350} />
  </MenuCanvas>
)
