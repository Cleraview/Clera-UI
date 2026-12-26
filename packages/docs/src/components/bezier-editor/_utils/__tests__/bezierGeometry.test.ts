import {
  curvePath,
  fromPlot,
  plotFrame,
  toPlot,
} from '@/components/bezier-editor/_utils/bezierGeometry'

const size = { width: 240, height: 260, padding: 20 }

describe('bezierGeometry', () => {
  it('maps values to the plot and back', () => {
    const frame = plotFrame([0.68, -0.6, 0.32, 1.6], size)
    const point = toPlot(frame, 0.3, 1.2)
    const back = fromPlot(frame, point.x, point.y)
    expect(back.x).toBeCloseTo(0.3)
    expect(back.y).toBeCloseTo(1.2)
  })

  it('keeps the whole curve inside the plot', () => {
    const frame = plotFrame([0.68, -0.6, 0.32, 1.6], size)
    const lowest = toPlot(frame, 0, -0.6)
    const highest = toPlot(frame, 1, 1.6)
    expect(lowest.y).toBeLessThanOrEqual(size.height)
    expect(highest.y).toBeGreaterThanOrEqual(0)
    expect(highest.x).toBeLessThanOrEqual(size.width)
  })

  it('draws a cubic path from the origin to the corner', () => {
    const frame = plotFrame([0, 0, 1, 1], size)
    expect(curvePath(frame, [0, 0, 1, 1])).toMatch(/^M [\d.]+ [\d.]+ C /)
  })
})
