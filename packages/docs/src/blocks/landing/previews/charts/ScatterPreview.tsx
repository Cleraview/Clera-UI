import type React from 'react'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Stage } from '@/blocks/landing/previews/_parts/Stage'
import { C, Plot, Axis, DOTS } from '@/blocks/landing/previews/charts/_parts'

export const ScatterPreview: React.FC = () => (
  <Stage>
    <Plot>
      <Axis />
      {DOTS.map(([x, y, s], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={s ? 4 : 5}
          fill={C[s]}
          fillOpacity="0.85"
          className="mp-anim mp-fade"
          style={revealDelay(i * 50)}
        />
      ))}
    </Plot>
  </Stage>
)
