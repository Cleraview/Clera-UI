import {
  clampZoom,
  fitZoom,
  nextZoomStep,
  previousZoomStep,
} from '@/blocks/playground/_utils/zoomLevel'

describe('zoomLevel', () => {
  it('keeps zoom inside the limits and rounds to whole percents', () => {
    expect(clampZoom(0.1)).toBe(0.25)
    expect(clampZoom(9)).toBe(2)
    expect(clampZoom(0.6666)).toBe(0.67)
  })

  it('steps to the next and previous preset from any zoom', () => {
    expect(nextZoomStep(1)).toBe(1.25)
    expect(nextZoomStep(0.6)).toBe(0.75)
    expect(nextZoomStep(2)).toBe(2)
    expect(previousZoomStep(1)).toBe(0.75)
    expect(previousZoomStep(0.6)).toBe(0.5)
    expect(previousZoomStep(0.25)).toBe(0.25)
  })

  it('fits the tighter side without passing the max zoom', () => {
    expect(
      fitZoom({ width: 2000, height: 2000 }, { width: 400, height: 800 }, 1)
    ).toBe(1)
    expect(
      fitZoom({ width: 2000, height: 2000 }, { width: 400, height: 800 })
    ).toBe(2)
    expect(
      fitZoom({ width: 1200, height: 700 }, { width: 420, height: 900 })
    ).toBe(0.77)
  })

  it('falls back to the smallest zoom when nothing fits', () => {
    expect(
      fitZoom({ width: 100, height: 100 }, { width: 1000, height: 1400 })
    ).toBe(0.25)
  })
})
