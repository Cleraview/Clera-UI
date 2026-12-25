import type React from 'react'
import { revealDelay } from '~/utils/motion/revealDelay'
import {
  INK,
  PALETTE,
  Sparkle,
} from '@clera/docs/blocks/landing/illustrations/_parts'
import { MenuCanvas } from '~/components/layout/menu/illustrations/MenuCanvas'

export const ButtonIllustration: React.FC = () => (
  <MenuCanvas>
    <g className="mp-anim mp-rise">
      <g
        className="mp-anim mp-press origin-center [transform-box:fill-box]"
        style={revealDelay(700)}
      >
        <rect
          x="44"
          y="50"
          width="132"
          height="50"
          rx="25"
          fill={PALETTE.violet}
        />
        <rect x="78" y="70" width="64" height="10" rx="5" fill={INK} />
      </g>
    </g>
    <g className="mp-anim mp-rise" style={revealDelay(350)}>
      <circle cx="176" cy="104" r="22" fill={PALETTE.orange} />
      <path
        d="M170 94 L170 116 L176 110 L184 118 L188 114 L180 106 L188 104 Z"
        fill={INK}
        strokeLinejoin="round"
      />
    </g>
    <Sparkle x={34} y={36} at={1100} />
    <Sparkle x={206} y={44} at={1250} />
  </MenuCanvas>
)
