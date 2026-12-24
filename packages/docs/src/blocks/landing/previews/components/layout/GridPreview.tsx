import type React from 'react'
import { Stage } from '@/blocks/landing/previews/_parts/Stage'
import {
  Frame,
  Block,
  GRID_ROWS,
} from '@/blocks/landing/previews/components/layout/_parts'

export const GridPreview: React.FC = () => (
  <Stage>
    <Frame className="grid-cols-12 grid-rows-3">
      {GRID_ROWS.flatMap((row, r) =>
        row.map((span, i) => (
          <Block
            key={`${r}-${i}`}
            at={r * 200 + i * 80}
            style={{ gridColumn: `span ${span}` }}
          />
        ))
      )}
    </Frame>
  </Stage>
)
