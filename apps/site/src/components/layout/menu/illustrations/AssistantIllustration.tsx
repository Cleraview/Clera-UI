import type React from 'react'
import { revealDelay } from '~/utils/motion/revealDelay'
import {
  INK,
  PALETTE,
  Sparkle,
} from '@clera/docs/blocks/landing/illustrations/_parts'
import { MenuCanvas } from '~/components/layout/menu/illustrations/MenuCanvas'

export const AssistantIllustration: React.FC = () => (
  <MenuCanvas>
    <g className="mp-anim mp-rise">
      <rect
        x="36"
        y="28"
        width="96"
        height="96"
        rx="28"
        fill={PALETTE.orange}
      />
      <path
        d="M84 46 Q87 70 108 76 Q87 82 84 106 Q81 82 60 76 Q81 70 84 46 Z"
        fill={INK}
        className="mp-anim mp-fade"
        style={revealDelay(400)}
      />
    </g>
    <g className="mp-anim mp-rise" style={revealDelay(600)}>
      <path
        d="M144 58 H198 A12 12 0 0 1 210 70 V94 A12 12 0 0 1 198 106 H162 L148 116 V104 A12 12 0 0 1 144 94 V70 A12 12 0 0 1 144 58 Z"
        fill={PALETTE.violet}
      />
      <rect x="156" y="72" width="40" height="7" rx="3.5" fill={INK} />
      <rect
        x="156"
        y="86"
        width="26"
        height="7"
        rx="3.5"
        fill={INK}
        opacity="0.6"
      />
    </g>
    <Sparkle x={200} y={30} at={1100} />
    <Sparkle x={30} y={130} at={1250} />
  </MenuCanvas>
)
