import type React from 'react'
import { Stage } from '@/blocks/landing/previews/_parts/Stage'
import {
  C,
  Plot,
  Axis,
  Path,
  LINE_A,
  LINE_B,
} from '@/blocks/landing/previews/charts/_parts'

export const LinePreview: React.FC = () => (
  <Stage>
    <Plot>
      <Axis />
      <Path d={LINE_A} color={C[0]} />
      <Path d={LINE_B} color={C[1]} at={250} />
    </Plot>
  </Stage>
)
