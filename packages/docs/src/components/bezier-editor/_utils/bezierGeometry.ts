import type { BezierPoints } from '@/components/bezier-editor/_utils/cubicBezier'

export interface PlotFrame {
  scale: number
  offsetX: number
  offsetY: number
  yMax: number
}

export interface PlotSize {
  width: number
  height: number
  padding: number
  paddingX?: number
}

export interface FittedPlotSize {
  width: number
  maxHeight: number
  padding: number
  paddingX: number
}

const HEADROOM = 0.1

export const yRangeOf = (points: BezierPoints) => ({
  min: Math.min(0, points[1], points[3]) - HEADROOM,
  max: Math.max(1, points[1], points[3]) + HEADROOM,
})

export const plotFrame = (
  points: BezierPoints,
  { width, height, padding, paddingX = padding }: PlotSize
): PlotFrame => {
  const range = yRangeOf(points)
  const innerWidth = width - paddingX * 2
  const innerHeight = height - padding * 2
  const scale = Math.min(innerWidth, innerHeight / (range.max - range.min))
  return {
    scale,
    offsetX: (width - scale) / 2,
    offsetY: (height - scale * (range.max - range.min)) / 2,
    yMax: range.max,
  }
}

export const fitPlotSize = (
  points: BezierPoints,
  { width, maxHeight, padding, paddingX }: FittedPlotSize
): PlotSize => {
  const range = yRangeOf(points)
  const innerWidth = width - paddingX * 2
  const height = Math.min(
    maxHeight,
    innerWidth * (range.max - range.min) + padding * 2
  )
  return { width, height, padding, paddingX }
}

export const toPlot = (frame: PlotFrame, x: number, y: number) => ({
  x: frame.offsetX + x * frame.scale,
  y: frame.offsetY + (frame.yMax - y) * frame.scale,
})

export const fromPlot = (frame: PlotFrame, x: number, y: number) => ({
  x: (x - frame.offsetX) / frame.scale,
  y: frame.yMax - (y - frame.offsetY) / frame.scale,
})

export const curvePath = (frame: PlotFrame, points: BezierPoints) => {
  const start = toPlot(frame, 0, 0)
  const first = toPlot(frame, points[0], points[1])
  const second = toPlot(frame, points[2], points[3])
  const end = toPlot(frame, 1, 1)
  return `M ${start.x} ${start.y} C ${first.x} ${first.y} ${second.x} ${second.y} ${end.x} ${end.y}`
}
