import type React from 'react'

type Cell = [number, number]

const GLYPHS: Record<string, Cell[]> = {
  '4': [
    [0, 0],
    [0, 1],
    [0, 2],
    [0, 3],
    [1, 3],
    [2, 3],
    [3, 3],
    [4, 2],
    [4, 3],
    [4, 4],
    [4, 5],
    [4, 6],
  ],
  '0': [
    [0, 0],
    [1, 0],
    [2, 0],
    [3, 0],
    [4, 0],
    [4, 1],
    [4, 2],
    [4, 3],
    [4, 4],
    [4, 5],
    [4, 6],
    [3, 6],
    [2, 6],
    [1, 6],
    [0, 6],
    [0, 5],
    [0, 4],
    [0, 3],
    [0, 2],
    [0, 1],
  ],
  '5': [
    [4, 0],
    [3, 0],
    [2, 0],
    [1, 0],
    [0, 0],
    [0, 1],
    [0, 2],
    [0, 3],
    [1, 3],
    [2, 3],
    [3, 3],
    [4, 3],
    [4, 4],
    [4, 5],
    [4, 6],
    [3, 6],
    [2, 6],
    [1, 6],
    [0, 6],
  ],
}

export const PITCH = 36
const SIZE = 28
const GAP_COLUMNS = 3
const STEP_MS = 45

export interface PixelCodeProps {
  code: string
  trip?: (digit: number, order: number) => boolean
  className?: string
  style?: React.CSSProperties
}

export const pixelCodeWidth = (code: string) =>
  (code.length * 5 + (code.length - 1) * GAP_COLUMNS) * PITCH - (PITCH - SIZE)

export const pixelDrawMs = (code: string) =>
  [...code].reduce((total, digit) => total + (GLYPHS[digit]?.length ?? 0), 0) *
  STEP_MS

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
