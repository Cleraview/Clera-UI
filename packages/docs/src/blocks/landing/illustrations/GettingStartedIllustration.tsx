import React from 'react'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import {
  Canvas,
  Draw,
  INK,
  PALETTE,
  Sparkle,
  Tile,
} from '@/blocks/landing/illustrations/_parts'

const TRAIL = [
  [192, 124],
  [210, 110],
  [229, 99],
]

export const GettingStartedIllustration: React.FC = () => (
  <Canvas>
    <Tile x={18} y={78} size={156} fill={PALETTE.violet} at={0}>
      <Draw d="M8 18 L24 30 L8 42" at={300} />
      <Draw d="M32 44 H52" at={700} />
    </Tile>
    {TRAIL.map(([cx, cy], i) => (
      <circle
        key={cx}
        cx={cx}
        cy={cy}
        r="5"
        fill="var(--text-color-ds-subtle)"
        className="mp-anim mp-fade"
        style={revealDelay(800 + i * 150)}
      />
    ))}
    <g className="mp-anim mp-rise" style={revealDelay(1300)}>
      <circle cx="300" cy="84" r="46" fill={PALETTE.orange} />
      <path
        d="M280 85 L294 99 L321 70"
        fill="none"
        stroke={INK}
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        className="mp-anim mp-draw"
        style={revealDelay(1600)}
      />
    </g>
    <Tile x={206} y={160} size={96} fill={PALETTE.teal} at={500}>
      <Draw
        d="M30 6 L54 18 V44 L30 56 L6 44 V18 Z M6 18 L30 30 L54 18 M30 30 V56"
        at={800}
      />
    </Tile>
    <Sparkle x={196} y={40} at={1800} />
    <Sparkle x={344} y={170} at={1950} />
    <Sparkle x={30} y={52} at={2100} />
  </Canvas>
)
