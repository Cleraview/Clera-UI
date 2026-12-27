import { CSS_KEYWORD_CURVES } from '@/components/bezier-editor/_utils/cssKeywordCurves'

export type BezierPoints = readonly [number, number, number, number]

export const BEZIER_Y_LIMIT = { min: -1, max: 2 } as const

const NUMBER = '\\s*(-?\\d*\\.?\\d+(?:e-?\\d+)?)\\s*'
const FOUR_NUMBERS = `${NUMBER},${NUMBER},${NUMBER},${NUMBER}`
const CUBIC_BEZIER = new RegExp(`^cubic-bezier\\(${FOUR_NUMBERS}\\)$`, 'i')
const BARE_NUMBERS = new RegExp(`^${FOUR_NUMBERS}$`)

const isInUnitRange = (value: number) => value >= 0 && value <= 1

export const roundBezierValue = (value: number) =>
  Math.round(value * 100) / 100 || 0

export const clampBezierX = (value: number) => Math.min(1, Math.max(0, value))

export const clampBezierY = (value: number) =>
  Math.min(BEZIER_Y_LIMIT.max, Math.max(BEZIER_Y_LIMIT.min, value))

export const parseBezier = (text: string): BezierPoints | null => {
  const trimmed = text.trim()
  const keyword = CSS_KEYWORD_CURVES[trimmed.toLowerCase()]
  if (keyword) return keyword
  const match = CUBIC_BEZIER.exec(trimmed) ?? BARE_NUMBERS.exec(trimmed)
  if (!match) return null
  const [x1, y1, x2, y2] = match.slice(1, 5).map(Number)
  if (!isInUnitRange(x1) || !isInUnitRange(x2)) return null
  return [x1, y1, x2, y2]
}

export const formatBezier = (points: BezierPoints) =>
  `cubic-bezier(${points.map(roundBezierValue).join(', ')})`

export const isSameBezier = (
  left: BezierPoints | null,
  right: BezierPoints | null
) => {
  if (!left || !right) return false
  return left.every(
    (value, index) => roundBezierValue(value) === roundBezierValue(right[index])
  )
}

export type BezierHandle = 'start' | 'end'

export const moveHandle = (
  points: BezierPoints,
  handle: BezierHandle,
  x: number,
  y: number
): BezierPoints => {
  const nextX = roundBezierValue(clampBezierX(x))
  const nextY = roundBezierValue(clampBezierY(y))
  if (handle === 'start') return [nextX, nextY, points[2], points[3]]
  return [points[0], points[1], nextX, nextY]
}

export const handlePoint = (points: BezierPoints, handle: BezierHandle) =>
  handle === 'start'
    ? { x: points[0], y: points[1] }
    : { x: points[2], y: points[3] }

export const nudgeHandle = (
  points: BezierPoints,
  handle: BezierHandle,
  deltaX: number,
  deltaY: number
) => {
  const point = handlePoint(points, handle)
  return moveHandle(points, handle, point.x + deltaX, point.y + deltaY)
}
