import type React from 'react'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Stage } from '@/blocks/landing/previews/_parts/Stage'
import {
  CATEGORICAL,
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
      {BARS.map((height, index) => (
        <rect
          key={index}
          x={20 + index * 29}
          y={105 - height * 0.7}
          width="18"
          height={height * 0.7}
          rx="3"
          fill={CATEGORICAL[0]}
          className={GROW}
          style={revealDelay(index * 80)}
        />
      ))}
      <Path
        path="M29 40 L58 28 L87 52 L116 22 L145 34 L174 18"
        color={CATEGORICAL[2]}
        at={500}
      />
    </Plot>
  </Stage>
)
