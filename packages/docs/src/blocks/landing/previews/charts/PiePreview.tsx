import type React from 'react'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Stage } from '@/blocks/landing/previews/_parts/Stage'
import { C, Plot, wedge } from '@/blocks/landing/previews/charts/_parts'

export const PiePreview: React.FC = () => (
  <Stage>
    <Plot>
      {[
        [0, 140],
        [140, 230],
        [230, 300],
        [300, 360],
      ].map(([start, end], i) => (
        <path
          key={i}
          d={wedge(48, start + 1.5, end - 1.5, 26)}
          fill={C[i]}
          className="mp-anim mp-fade"
          style={revealDelay(i * 150)}
        />
      ))}
    </Plot>
  </Stage>
)
