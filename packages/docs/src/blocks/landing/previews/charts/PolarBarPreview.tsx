import type React from 'react'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Stage } from '@/blocks/landing/previews/_parts/Stage'
import { CATEGORICAL, Plot } from '@/blocks/landing/previews/charts/_parts'
import { wedge } from '@/blocks/landing/previews/charts/_utils/geometry'

export const PolarBarPreview: React.FC = () => (
  <Stage>
    <Plot>
      {[48, 32, 16].map(radius => (
        <circle
          key={radius}
          cx="100"
          cy="55"
          r={radius}
          className="stroke-(--border-color-ds-default)"
          strokeDasharray="2 3"
        />
      ))}
      {[30, 46, 24, 40, 50, 34].map((radius, index) => (
        <path
          key={index}
          d={wedge(radius, index * 60 + 4, index * 60 + 56, 8)}
          fill={CATEGORICAL[index % 3]}
          className="mp-anim mp-fade"
          style={revealDelay(index * 100)}
        />
      ))}
    </Plot>
  </Stage>
)
