import {
  formatBezier,
  isSameBezier,
  moveHandle,
  nudgeHandle,
  parseBezier,
} from '@/components/bezier-editor/_utils/cubicBezier'

describe('parseBezier', () => {
  it('reads cubic-bezier functions and bare numbers', () => {
    expect(parseBezier('cubic-bezier(0.42, 0, 0.58, 1)')).toEqual([
      0.42, 0, 0.58, 1,
    ])
    expect(parseBezier(' 0.2,0,0,1 ')).toEqual([0.2, 0, 0, 1])
  })

  it('reads CSS keywords', () => {
    expect(parseBezier('ease-in-out')).toEqual([0.42, 0, 0.58, 1])
    expect(parseBezier('LINEAR')).toEqual([0, 0, 1, 1])
  })

  it('accepts y values outside the unit range', () => {
    expect(parseBezier('cubic-bezier(0.68, -0.6, 0.32, 1.6)')).toEqual([
      0.68, -0.6, 0.32, 1.6,
    ])
  })

  it('rejects x values outside the unit range and other text', () => {
    expect(parseBezier('cubic-bezier(1.2, 0, 0.5, 1)')).toBeNull()
    expect(parseBezier('steps(4)')).toBeNull()
    expect(parseBezier('0.1, 0.2, 0.3')).toBeNull()
  })
})

describe('formatBezier', () => {
  it('rounds to two decimals', () => {
    expect(formatBezier([0.123, -0.0001, 0.5, 1])).toBe(
      'cubic-bezier(0.12, 0, 0.5, 1)'
    )
  })
})

describe('isSameBezier', () => {
  it('compares rounded points', () => {
    expect(isSameBezier([0.421, 0, 0.58, 1], [0.42, 0, 0.58, 1])).toBe(true)
    expect(isSameBezier([0.5, 0, 0.58, 1], [0.42, 0, 0.58, 1])).toBe(false)
    expect(isSameBezier(null, [0, 0, 1, 1])).toBe(false)
  })
})

describe('moveHandle and nudgeHandle', () => {
  it('moves only the chosen handle and clamps it', () => {
    expect(moveHandle([0.2, 0, 0.8, 1], 'start', 1.4, 5)).toEqual([
      1, 2, 0.8, 1,
    ])
    expect(moveHandle([0.2, 0, 0.8, 1], 'end', -1, -3)).toEqual([0.2, 0, 0, -1])
  })

  it('nudges a handle by a delta', () => {
    expect(nudgeHandle([0.2, 0, 0.8, 1], 'end', 0.1, -0.01)).toEqual([
      0.2, 0, 0.9, 0.99,
    ])
  })
})
