import type React from 'react'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Stage } from '@/blocks/landing/previews/_parts/Stage'
import { C, Plot, wedge } from '@/blocks/landing/previews/charts/_parts'

export const PolarBarPreview: React.FC = () => (
  <Stage>
    <Plot>
      {[48, 32, 16].map(r => (
        <circle
          key={r}
          cx="100"
          cy="55"
          r={r}
          className="stroke-(--border-color-ds-default)"
          strokeDasharray="2 3"
        />
      ))}
      {[30, 46, 24, 40, 50, 34].map((r, i) => (
        <path
          key={i}
          d={wedge(r, i * 60 + 4, i * 60 + 56, 8)}
          fill={C[i % 3]}
          className="mp-anim mp-fade"
          style={revealDelay(i * 100)}
        />
      ))}
    </Plot>
  </Stage>
)
