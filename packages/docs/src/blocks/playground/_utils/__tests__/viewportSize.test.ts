import {
  clampViewportLength,
  resolveViewport,
} from '@/blocks/playground/_utils/viewportSize'
import { sizeAfterDrag } from '@/blocks/playground/_hooks/useViewportResize'

const responsiveSize = { width: 400, height: 640 }

describe('resolveViewport', () => {
  it('returns nothing for the fill viewport', () => {
    expect(
      resolveViewport({ viewport: 'fill', responsiveSize, isLandscape: false })
    ).toBeNull()
  })

  it('uses the responsive size without a frame', () => {
    expect(
      resolveViewport({
        viewport: 'responsive',
        responsiveSize,
        isLandscape: true,
      })
    ).toEqual({ width: 400, height: 640, frame: 'none', isLandscape: false })
  })

  it('swaps device sides in landscape', () => {
    const viewport = resolveViewport({
      viewport: 'iphone-17',
      responsiveSize,
      isLandscape: true,
    })
    expect(viewport).toMatchObject({
      width: 874,
      height: 402,
      frame: 'phone',
      isLandscape: true,
    })
  })
})

describe('clampViewportLength', () => {
  it('keeps sizes inside the limits and rounds them', () => {
    expect(clampViewportLength(10)).toBe(240)
    expect(clampViewportLength(9000)).toBe(2560)
    expect(clampViewportLength(500.6)).toBe(501)
  })
})

describe('sizeAfterDrag', () => {
  const start = { x: 100, y: 100, size: responsiveSize }

  it('grows the width twice as fast because the frame stays centered', () => {
    expect(sizeAfterDrag({ ...start, edge: 'right' }, 150, 400, 1)).toEqual({
      width: 500,
      height: 640,
    })
  })

  it('accounts for zoom when dragging the corner', () => {
    expect(sizeAfterDrag({ ...start, edge: 'corner' }, 150, 200, 2)).toEqual({
      width: 450,
      height: 690,
    })
  })
})
