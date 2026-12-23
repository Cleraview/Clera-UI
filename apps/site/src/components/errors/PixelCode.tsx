import type React from 'react'
import {
  GAP_COLUMNS,
  GLYPHS,
  PITCH,
  SIZE,
  STEP_MS,
  pixelCodeWidth,
} from './_utils/pixel'

export interface PixelCodeProps {
  code: string
  trip?: (digit: number, order: number) => boolean
  className?: string
  style?: React.CSSProperties
}

export const PixelCode: React.FC<PixelCodeProps> = ({
  code,
  trip,
  className,
  style,
}) => {
  const width = pixelCodeWidth(code)
  const height = 7 * PITCH - (PITCH - SIZE)
  let order = 0

  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${width} ${height}`}
      className={className}
      style={{ overflow: 'visible', ...style }}
    >
      {[...code].map((digit, digitIndex) =>
        (GLYPHS[digit] ?? []).map(([col, row], cellIndex) => {
          const index = order++
          const x = (digitIndex * (5 + GAP_COLUMNS) + col) * PITCH
          const tripping = trip?.(digitIndex, cellIndex) ?? false
          return (
            <rect
              key={`${digitIndex}-${col}-${row}`}
              x={x}
              y={row * PITCH}
              width={SIZE}
              height={SIZE}
              rx={6}
              className={tripping ? 'pixel-cell pixel-trip' : 'pixel-cell'}
              style={
                {
                  '--pixel-delay': `${index * STEP_MS}ms`,
                  '--pixel-trip-delay': `${(cellIndex % 4) * 70}ms`,
                } as React.CSSProperties
              }
            />
          )
        })
      )}
    </svg>
  )
}
