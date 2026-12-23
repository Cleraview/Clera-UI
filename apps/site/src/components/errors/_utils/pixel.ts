export type Cell = [number, number]

export const GLYPHS: Record<string, Cell[]> = {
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
export const SIZE = 28
export const GAP_COLUMNS = 3
export const STEP_MS = 45

export const pixelCodeWidth = (code: string) =>
  (code.length * 5 + (code.length - 1) * GAP_COLUMNS) * PITCH - (PITCH - SIZE)

export const pixelDrawMs = (code: string) =>
  [...code].reduce((total, digit) => total + (GLYPHS[digit]?.length ?? 0), 0) *
  STEP_MS

