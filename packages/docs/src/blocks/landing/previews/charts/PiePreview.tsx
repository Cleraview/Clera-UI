import type React from 'react'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Stage } from '@/blocks/landing/previews/_parts/Stage'
import { CATEGORICAL, Plot } from '@/blocks/landing/previews/charts/_parts'
import { wedge } from '@/blocks/landing/previews/charts/_utils/geometry'

export const PiePreview: React.FC = () => (
  <Stage>
    <Plot>
      {[
        [0, 140],
        [140, 230],
        [230, 300],
        [300, 360],
      ].map(([start, end], index) => (
        <path
          key={index}
          d={wedge(48, start + 1.5, end - 1.5, 26)}
          fill={CATEGORICAL[index]}
          className="mp-anim mp-fade"
          style={revealDelay(index * 150)}
        />
      ))}
    </Plot>
  </Stage>
)
