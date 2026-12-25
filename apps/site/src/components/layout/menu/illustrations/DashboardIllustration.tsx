import type React from 'react'
import { revealDelay } from '~/utils/motion/revealDelay'
import {
  INK,
  PALETTE,
  Sparkle,
} from '@clera/docs/blocks/landing/illustrations/_parts'
import { MenuCanvas } from '~/components/layout/menu/illustrations/MenuCanvas'

export const DashboardIllustration: React.FC = () => (
  <MenuCanvas>
    <g className="mp-anim mp-rise">
      <rect x="30" y="28" width="104" height="94" rx="22" fill={PALETTE.blue} />
      {[
        [50, 30],
        [68, 52],
        [86, 40],
        [104, 62],
      ].map(([x, h], i) => (
        <rect
          key={x}
          x={x}
          y={102 - h}
          width="12"
          height={h}
          rx="5"
          fill={INK}
          className="mp-anim mp-grow origin-bottom [transform-box:fill-box]"
          style={revealDelay(300 + i * 100)}
        />
      ))}
    </g>
    <g className="mp-anim mp-rise" style={revealDelay(250)}>
      <rect
        x="142"
        y="28"
        width="68"
        height="44"
        rx="16"
        fill={PALETTE.orange}
      />
      <rect x="156" y="44" width="40" height="12" rx="6" fill={INK} />
    </g>
    <g className="mp-anim mp-rise" style={revealDelay(450)}>
      <rect x="142" y="80" width="68" height="42" rx="16" fill={PALETTE.teal} />
      <path
        d="M154 110 L168 98 L180 104 L198 90"
        fill="none"
        stroke={INK}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        className="mp-anim mp-draw"
        style={revealDelay(900)}
      />
    </g>
    <Sparkle x={222} y={20} at={1300} />
  </MenuCanvas>
)
