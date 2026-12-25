import type React from 'react'
import { Stage } from '@/blocks/landing/previews/_parts/Stage'
import {
  CATEGORICAL,
  Plot,
  Path,
} from '@/blocks/landing/previews/charts/_parts'

export const LinePanelsPreview: React.FC = () => (
  <Stage>
    <Plot>
      {[0, 1, 2].map(index => (
        <g key={index}>
          <line
            x1="10"
            x2="190"
            y1={34 + index * 36}
            y2={34 + index * 36}
            className="stroke-(--border-color-ds-default)"
          />
          <Path
            path={`M10 ${28 + index * 36} C 40 ${14 + index * 36}, 70 ${30 + index * 36}, 100 ${18 + index * 36} S 160 ${10 + index * 36}, 190 ${20 + index * 36}`}
            color={CATEGORICAL[index]}
            width={2}
            at={index * 200}
          />
        </g>
      ))}
    </Plot>
  </Stage>
)
