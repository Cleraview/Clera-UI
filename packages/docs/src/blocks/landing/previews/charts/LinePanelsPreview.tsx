import type React from 'react'
import { Stage } from '@/blocks/landing/previews/_parts/Stage'
import { C, Plot, Path } from '@/blocks/landing/previews/charts/_parts'

export const LinePanelsPreview: React.FC = () => (
  <Stage>
    <Plot>
      {[0, 1, 2].map(i => (
        <g key={i}>
          <line
            x1="10"
            x2="190"
            y1={34 + i * 36}
            y2={34 + i * 36}
            className="stroke-(--border-color-ds-default)"
          />
          <Path
            d={`M10 ${28 + i * 36} C 40 ${14 + i * 36}, 70 ${30 + i * 36}, 100 ${18 + i * 36} S 160 ${10 + i * 36}, 190 ${20 + i * 36}`}
            color={C[i]}
            width={2}
            at={i * 200}
          />
        </g>
      ))}
    </Plot>
  </Stage>
)
