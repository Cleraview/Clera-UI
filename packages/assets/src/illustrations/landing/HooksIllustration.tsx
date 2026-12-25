import React from 'react'
import { revealDelay } from '@assets/utils/revealDelay'
import { Canvas, INK, PALETTE } from '@assets/illustrations/_parts'

const FRAME = { x: 14, y: 22, width: 332, height: 236 }

const Panel: React.FC<{
  x: number
  y: number
  width: number
  height: number
  fill: string
  at: number
  children?: React.ReactNode
}> = ({ x, y, width, height, fill, at, children }) => (
  <g className="mp-anim mp-fade" style={revealDelay(at)}>
    <rect x={x} y={y} width={width} height={height} fill={fill} />
    {children}
  </g>
)

const DOTS = Array.from({ length: 4 }, (_, row) =>
  Array.from({ length: 4 }, (_, column) => [258 + column * 20, 42 + row * 20])
).flat()

const GRID_X = Array.from({ length: 9 }, (_, index) => 14 + index * 20)
const GRID_Y = Array.from({ length: 7 }, (_, index) => 132 + index * 20)

export const HooksIllustration: React.FC = () => (
  <Canvas>
    <defs>
      <clipPath id="hooks-frame">
        <rect {...FRAME} rx="30" />
      </clipPath>
    </defs>
    <g clipPath="url(#hooks-frame)">
      <Panel
        x={14}
        y={22}
        width={124}
        height={110}
        fill={PALETTE.violet}
        at={0}
      >
        <path
          d="M30 86 C 44 50, 58 50, 52 74 S 74 98, 80 66 S 104 46, 98 74 S 116 92, 124 70"
          fill="none"
          stroke={INK}
          strokeWidth="6"
          strokeLinecap="round"
          pathLength={1}
          className="mp-anim mp-draw"
          style={revealDelay(400)}
        />
      </Panel>
      <Panel
        x={138}
        y={22}
        width={104}
        height={110}
        fill="var(--background-color-ds-neutral-bold)"
        at={120}
      >
        {[
          [158, 52, 54],
          [170, 72, 46],
          [170, 92, 60],
          [158, 112, 30],
        ].map(([x, y, width], index) => (
          <rect
            key={y}
            x={x}
            y={y - 4}
            width={width}
            height="8"
            rx="4"
            fill={INK}
            opacity={index === 1 ? 1 : 0.55}
            className="mp-anim mp-stream origin-left [transform-box:fill-box]"
            style={revealDelay(500 + index * 120)}
          />
        ))}
      </Panel>
      <Panel
        x={242}
        y={22}
        width={104}
        height={110}
        fill={PALETTE.teal}
        at={240}
      >
        {DOTS.map(([cx, cy], index) => (
          <circle
            key={index}
            cx={cx}
            cy={cy}
            r={index === 9 ? 7 : 2.5}
            fill={index === 9 ? PALETTE.orange : INK}
            opacity={index === 9 ? 1 : 0.6}
            className={index === 9 ? 'mp-anim mp-press' : undefined}
            style={index === 9 ? revealDelay(1100) : undefined}
          />
        ))}
      </Panel>
      <Panel
        x={14}
        y={132}
        width={176}
        height={126}
        fill={PALETTE.orange}
        at={360}
      >
        {GRID_X.map(x => (
          <line
            key={`x${x}`}
            x1={x}
            x2={x}
            y1="132"
            y2="258"
            stroke={INK}
            strokeOpacity="0.25"
          />
        ))}
        {GRID_Y.map(y => (
          <line
            key={`y${y}`}
            x1="14"
            x2="190"
            y1={y}
            y2={y}
            stroke={INK}
            strokeOpacity="0.25"
          />
        ))}
        <g className="mp-anim mp-rise" style={revealDelay(900)}>
          <rect
            x="40"
            y="172"
            width="124"
            height="44"
            rx="14"
            fill="var(--background-color-ds-elevation-surface-raised)"
          />
          <path
            d="M58 194 L66 202 L80 186"
            fill="none"
            stroke="var(--text-color-ds-success)"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text
            x="92"
            y="200"
            fontSize="17"
            fontWeight="700"
            fill="var(--text-color-ds-default)"
          >
            Copied
          </text>
        </g>
      </Panel>
      <Panel
        x={190}
        y={132}
        width={156}
        height={126}
        fill={PALETTE.blue}
        at={480}
      >
        <path
          d="M212 178 H324 M212 170 V186 M324 170 V186"
          stroke={INK}
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
          className="mp-anim mp-stream origin-left [transform-box:fill-box]"
          style={revealDelay(800)}
        />
        {[232, 252, 272, 292, 312].map(x => (
          <line
            key={x}
            x1={x}
            x2={x}
            y1="178"
            y2="171"
            stroke={INK}
            strokeWidth="2"
          />
        ))}
        <text
          x="268"
          y="222"
          textAnchor="middle"
          fontSize="20"
          fontWeight="700"
          fill={INK}
          className="mp-anim mp-fade font-(family-name:--font-code)"
          style={revealDelay(1200)}
        >
          320 × 180
        </text>
      </Panel>
    </g>
  </Canvas>
)
