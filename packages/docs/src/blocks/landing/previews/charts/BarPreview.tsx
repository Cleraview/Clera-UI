import type React from 'react'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Stage } from '@/blocks/landing/previews/_parts/Stage'
import {
  CATEGORICAL,
  GROW,
  Plot,
  Axis,
  BARS,
} from '@/blocks/landing/previews/charts/_parts'

export const BarPreview: React.FC = () => (
  <Stage>
    <Plot>
      <Axis />
      {BARS.map((height, index) => (
        <rect
          key={index}
          x={20 + index * 29}
          y={105 - height}
          width="18"
          height={height}
          rx="3"
          fill={CATEGORICAL[index % 2]}
          className={GROW}
          style={revealDelay(index * 90)}
        />
      ))}
    </Plot>
  </Stage>
)
