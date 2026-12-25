import type React from 'react'
import { revealDelay } from '~/utils/motion/revealDelay'
import {
  INK,
  PALETTE,
  Sparkle,
} from '@clera/docs/blocks/landing/illustrations/_parts'
import { MenuCanvas } from '~/components/layout/menu/illustrations/MenuCanvas'

export const ChatIllustration: React.FC = () => (
  <MenuCanvas>
    <g className="mp-anim mp-rise">
      <path
        d="M40 30 H140 A16 16 0 0 1 156 46 V70 A16 16 0 0 1 140 86 H62 L44 100 V84 A16 16 0 0 1 40 70 V46 A16 16 0 0 1 56 30 Z"
        fill={PALETTE.violet}
      />
      <rect x="60" y="48" width="72" height="8" rx="4" fill={INK} />
      <rect
        x="60"
        y="62"
        width="44"
        height="8"
        rx="4"
        fill={INK}
        opacity="0.6"
      />
    </g>
    <g className="mp-anim mp-rise" style={revealDelay(600)}>
      <path
        d="M118 84 H196 A14 14 0 0 1 210 98 V112 A14 14 0 0 1 196 126 V138 L182 126 H118 A14 14 0 0 1 104 112 V98 A14 14 0 0 1 118 84 Z"
        fill={PALETTE.teal}
      />
      {[136, 156, 176].map((cx, i) => (
        <circle
          key={cx}
          cx={cx}
          cy="105"
          r="5"
          fill={INK}
          className="mp-anim mp-dot"
          style={revealDelay(900 + i * 150)}
        />
      ))}
    </g>
    <Sparkle x={196} y={36} at={1200} />
  </MenuCanvas>
)
