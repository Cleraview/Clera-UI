import type React from 'react'
import { Stage } from '@/blocks/landing/previews/_parts/Stage'
import {
  CATEGORICAL,
  Plot,
  Path,
  LINE_A,
} from '@/blocks/landing/previews/charts/_parts'

export const MultiXLinePreview: React.FC = () => (
  <Stage>
    <Plot>
      <line x1="10" x2="190" y1="105" y2="105" stroke={CATEGORICAL[0]} />
      <line x1="10" x2="190" y1="6" y2="6" stroke={CATEGORICAL[1]} />
      {[30, 70, 110, 150].map(x => (
        <g key={x}>
          <line x1={x} x2={x} y1="105" y2="101" stroke={CATEGORICAL[0]} />
          <line
            x1={x + 20}
            x2={x + 20}
            y1="6"
            y2="10"
            stroke={CATEGORICAL[1]}
          />
        </g>
      ))}
      <Path path={LINE_A} color={CATEGORICAL[0]} />
      <Path
        path="M10 40 C 40 55, 70 30, 100 60 S 150 70, 190 45"
        color={CATEGORICAL[1]}
        at={250}
      />
    </Plot>
  </Stage>
)
