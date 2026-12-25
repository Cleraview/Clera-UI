import type React from 'react'
import { revealDelay } from '~/utils/motion/revealDelay'
import {
  INK,
  PALETTE,
  Sparkle,
} from '@clera/docs/blocks/landing/illustrations/_parts'
import { MenuCanvas } from '~/components/layout/menu/illustrations/MenuCanvas'

export const PromptIllustration: React.FC = () => (
  <MenuCanvas>
    <g className="mp-anim mp-rise">
      <rect x="28" y="50" width="184" height="52" rx="26" fill={PALETTE.blue} />
      <rect
        x="52"
        y="72"
        width="86"
        height="8"
        rx="4"
        fill={INK}
        className="mp-anim mp-stream origin-left [transform-box:fill-box]"
        style={revealDelay(300)}
      />
      <g
        className="mp-anim mp-press origin-center [transform-box:fill-box]"
        style={revealDelay(1100)}
      >
        <circle cx="186" cy="76" r="18" fill={PALETTE.orange} />
        <path
          d="M186 86 V67 M178 74 L186 66 L194 74"
          fill="none"
          stroke={INK}
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </g>
    <Sparkle x={40} y={30} at={1300} />
    <Sparkle x={200} y={124} at={1450} />
  </MenuCanvas>
)
