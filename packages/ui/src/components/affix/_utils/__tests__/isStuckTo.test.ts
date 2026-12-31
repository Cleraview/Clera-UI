import { isStuckTo } from '@/components/affix/_utils'

const AREA = { top: 0, bottom: 600, canScrollUp: true, canScrollDown: true }

describe('isStuckTo', () => {
  it.each([
    ['below its edge', { top: 200, bottom: 240 }, 0, false],
    ['on the edge', { top: 0, bottom: 40 }, 0, true],
    ['on the edge with an offset', { top: 64, bottom: 104 }, 64, true],
    ['on a fraction of a pixel', { top: 64.4, bottom: 104.4 }, 64, true],
    ['pushed out but still visible', { top: -20, bottom: 20 }, 0, true],
    ['scrolled away', { top: -60, bottom: -20 }, 0, false],
  ])('top, %s', (_name, rect, offset, expected) => {
    expect(isStuckTo('top', rect, AREA, offset)).toBe(expected)
  })

  it.each([
    ['above its edge', { top: 200, bottom: 240 }, 0, false],
    ['on the edge', { top: 560, bottom: 600 }, 0, true],
    ['on the edge with an offset', { top: 544, bottom: 584 }, 16, true],
    ['not reached yet', { top: 640, bottom: 680 }, 0, false],
  ])('bottom, %s', (_name, rect, offset, expected) => {
    expect(isStuckTo('bottom', rect, AREA, offset)).toBe(expected)
  })

  it('is not stuck at rest at the start or the end of the page', () => {
    expect(
      isStuckTo(
        'top',
        { top: 0, bottom: 40 },
        { ...AREA, canScrollUp: false },
        0
      )
    ).toBe(false)
    expect(
      isStuckTo(
        'bottom',
        { top: 560, bottom: 600 },
        { ...AREA, canScrollDown: false },
        0
      )
    ).toBe(false)
  })
})
