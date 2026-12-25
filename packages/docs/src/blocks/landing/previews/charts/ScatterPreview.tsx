import type React from 'react'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Stage } from '@/blocks/landing/previews/_parts/Stage'
import {
  CATEGORICAL,
  Plot,
  Axis,
  DOTS,
} from '@/blocks/landing/previews/charts/_parts'

export const ScatterPreview: React.FC = () => (
  <Stage>
    <Plot>
      <Axis />
      {DOTS.map(([x, y, size], index) => (
        <circle
          key={index}
          cx={x}
          cy={y}
          r={size ? 4 : 5}
          fill={CATEGORICAL[size]}
          fillOpacity="0.85"
          className="mp-anim mp-fade"
          style={revealDelay(index * 50)}
        />
      ))}
    </Plot>
  </Stage>
)
