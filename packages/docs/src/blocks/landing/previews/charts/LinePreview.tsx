import type React from 'react'
import { Stage } from '@/blocks/landing/previews/_parts/Stage'
import {
  CATEGORICAL,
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
      <Path path={LINE_A} color={CATEGORICAL[0]} />
      <Path path={LINE_B} color={CATEGORICAL[1]} at={250} />
    </Plot>
  </Stage>
)
