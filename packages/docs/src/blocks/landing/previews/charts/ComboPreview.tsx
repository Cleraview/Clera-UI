import type React from 'react'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Stage } from '@/blocks/landing/previews/_parts/Stage'
import {
  C,
  GROW,
  Plot,
  Axis,
  Path,
  BARS,
} from '@/blocks/landing/previews/charts/_parts'

export const ComboPreview: React.FC = () => (
  <Stage>
    <Plot>
      <Axis />
      {BARS.map((h, i) => (
        <rect
          key={i}
          x={20 + i * 29}
          y={105 - h * 0.7}
          width="18"
          height={h * 0.7}
          rx="3"
          fill={C[0]}
          className={GROW}
          style={revealDelay(i * 80)}
        />
      ))}
      <Path
        d="M29 40 L58 28 L87 52 L116 22 L145 34 L174 18"
        color={C[2]}
        at={500}
      />
    </Plot>
  </Stage>
)
