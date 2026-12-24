import type React from 'react'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Stage } from '@/blocks/landing/previews/_parts/Stage'
import {
  C,
  GROW,
  Plot,
  Axis,
  BARS,
} from '@/blocks/landing/previews/charts/_parts'

export const BarPreview: React.FC = () => (
  <Stage>
    <Plot>
      <Axis />
      {BARS.map((h, i) => (
        <rect
          key={i}
          x={20 + i * 29}
          y={105 - h}
          width="18"
          height={h}
          rx="3"
          fill={C[i % 2]}
          className={GROW}
          style={revealDelay(i * 90)}
        />
      ))}
    </Plot>
  </Stage>
)
