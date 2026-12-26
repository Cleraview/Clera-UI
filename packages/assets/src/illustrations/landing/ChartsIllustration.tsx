import React from 'react'
import { revealDelay } from '@assets/utils/revealDelay'
import { Canvas, INK, PALETTE, Sparkle } from '@assets/illustrations/_parts'

const BARS = [
  [70, 70],
  [104, 104],
  [138, 52],
  [172, 128],
]

const LINE = 'M24 236 L96 196 L160 214 L236 150 L332 118'

export const ChartsIllustration: React.FC = () => (
  <Canvas>
    <g className="mp-anim mp-rise">
      <circle
        cx="262"
        cy="92"
        r="54"
        fill="none"
        stroke={PALETTE.orange}
        strokeWidth="30"
      />
      <circle
        cx="262"
        cy="92"
        r="54"
        fill="none"
        stroke={PALETTE.violet}
        strokeWidth="30"
        pathLength={1}
        transform="rotate(-90 262 92)"
        className="mp-anim mp-draw"
        style={{ strokeDasharray: '0.3 1', ...revealDelay(500) }}
      />
    </g>
    <g className="mp-anim mp-rise" style={revealDelay(150)}>
      <rect
        x="44"
        y="44"
        width="186"
        height="186"
        rx="52"
        fill={PALETTE.teal}
      />
      {BARS.map(([x, height], index) => (
        <rect
          key={x}
          x={x}
          y={200 - height}
          width="22"
          height={height}
          rx="8"
          fill={INK}
          className="mp-anim mp-grow origin-bottom [transform-box:fill-box]"
          style={revealDelay(400 + index * 120)}
        />
      ))}
    </g>
    <path
      d={LINE}
      fill="none"
      stroke={PALETTE.gap}
      strokeWidth="18"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mp-anim mp-fade"
      style={revealDelay(900)}
    />
    <path
      d={LINE}
      fill="none"
      stroke={PALETTE.violet}
      strokeWidth="9"
      strokeLinecap="round"
      strokeLinejoin="round"
      pathLength={1}
      className="mp-anim mp-draw"
      style={revealDelay(900)}
    />
    {[
      [96, 196],
      [160, 214],
      [236, 150],
    ].map(([cx, cy], index) => (
      <circle
        key={cx}
        cx={cx}
        cy={cy}
        r="9"
        fill={PALETTE.violet}
        stroke={PALETTE.gap}
        strokeWidth="4"
        className="mp-anim mp-fade"
        style={revealDelay(1500 + index * 120)}
      />
    ))}
    <Sparkle x={330} y={196} at={1800} />
    <Sparkle x={26} y={90} at={1950} />
  </Canvas>
)
