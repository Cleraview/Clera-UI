import { fillMarker } from '../fillMarker'
import { stretchMarker } from '../stretchMarker'

const BOXES = [
  { top: 0, height: 24 },
  { top: 36, height: 24 },
  { top: 72, height: 24 },
]

const at = (progress: number, travel = 100, index = 0) => ({
  index,
  progress,
  distanceToNext: travel * (1 - progress),
})

describe('fillMarker', () => {
  it('fills to the end of the current link and on to the next', () => {
    expect(fillMarker(BOXES, at(0))).toEqual({ index: 0, top: 0, height: 24 })
    expect(fillMarker(BOXES, at(0.5)).height).toBe(42)
  })

  it('is full at the last link', () => {
    expect(fillMarker(BOXES, { index: 2, progress: 0 }).height).toBe(96)
  })
})

describe('stretchMarker', () => {
  it('rests on the dot until the next section comes near', () => {
    expect(stretchMarker(BOXES, at(0.5), 12, false)).toEqual({
      index: 0,
      top: 6,
      height: 12,
    })
  })

  it('grows to the next dot, then lets go of the last one', () => {
    const reach = stretchMarker(BOXES, at(0.8), 12, false)
    expect(reach.top).toBeCloseTo(6)
    expect(reach.height).toBeCloseTo(48)
    const release = stretchMarker(BOXES, at(0.9), 12, false)
    expect(release.index).toBe(1)
    expect(release.top).toBeCloseTo(24)
    expect(release.height).toBeCloseTo(30)
  })

  it('stretches only near the end of a long section', () => {
    expect(stretchMarker(BOXES, at(0.8, 4000), 12, false).height).toBe(12)
    expect(
      stretchMarker(BOXES, at(0.96, 4000), 12, false).height
    ).toBeGreaterThan(12)
  })

  it('jumps without stretching for reduced motion', () => {
    expect(stretchMarker(BOXES, at(0.7), 12, true).top).toBe(6)
    expect(stretchMarker(BOXES, at(0.9), 12, true)).toEqual({
      index: 1,
      top: 42,
      height: 12,
    })
  })

  it('stays on the last dot', () => {
    const last = { index: 2, progress: 0, distanceToNext: null }
    expect(stretchMarker(BOXES, last, 12, false)).toEqual({
      index: 2,
      top: 78,
      height: 12,
    })
  })
})
