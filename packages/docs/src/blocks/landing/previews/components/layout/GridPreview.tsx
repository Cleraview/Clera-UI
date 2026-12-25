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
      {GRID_ROWS.flatMap((row, rowIndex) =>
        row.map((span, spanIndex) => (
          <Block
            key={`${rowIndex}-${spanIndex}`}
            at={rowIndex * 200 + spanIndex * 80}
            style={{ gridColumn: `span ${span}` }}
          />
        ))
      )}
    </Frame>
  </Stage>
)
