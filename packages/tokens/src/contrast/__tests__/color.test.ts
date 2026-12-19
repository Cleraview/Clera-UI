import { composite, contrastRatio, parseColor, toHex } from '../color'

describe('parseColor', () => {
  it('reads short, long and alpha hex', () => {
    expect(parseColor('#fff')).toEqual([255, 255, 255, 1])
    expect(parseColor('#1F1F21')).toEqual([31, 31, 33, 1])
    expect(parseColor('#00000080')[3]).toBeCloseTo(0.5, 2)
  })

  it('reads rgb and rgba in comma and space syntax', () => {
    expect(parseColor('rgb(10, 20, 30)')).toEqual([10, 20, 30, 1])
    expect(parseColor('rgba(0, 0, 0, .6)')).toEqual([0, 0, 0, 0.6])
    expect(parseColor('rgb(10 20 30 / 50%)')).toEqual([10, 20, 30, 0.5])
  })

  it('converts oklch to the same sRGB values the browser renders', () => {
    expect(parseColor('oklch(54.6% 0.245 262.881)')).toEqual([21, 93, 252, 1])
    expect(parseColor('oklch(54.1% 0.281 293.009)')).toEqual([127, 34, 254, 1])
    expect(parseColor('oklch(57.7% 0.245 27.325)')).toEqual([231, 0, 11, 1])
    expect(parseColor('oklch(98.5% 0 0)')).toEqual([250, 250, 250, 1])
  })

  it('mixes a color with transparent in srgb', () => {
    expect(
      parseColor('color-mix(in srgb, oklch(14.5% 0 0) 60%, transparent)')
    ).toEqual([10, 10, 10, 0.6])
  })

  it('reads srgb color() values the browser reports for mixes', () => {
    expect(parseColor('color(srgb 0.04 0.04 0.04 / 0.6)')).toEqual([
      10, 10, 10, 0.6,
    ])
    expect(parseColor('color(srgb 1 0.5 0)')).toEqual([255, 128, 0, 1])
    expect(() => parseColor('color(display-p3 1 0 0)')).toThrow()
  })

  it('rejects colors it cannot measure', () => {
    expect(() => parseColor('hsl(0 0% 0%)')).toThrow('Unsupported color')
  })
})

describe('contrast', () => {
  it('measures black on white as 21 and identical colors as 1', () => {
    expect(contrastRatio([0, 0, 0], [255, 255, 255])).toBeCloseTo(21, 5)
    expect(contrastRatio([120, 120, 120], [120, 120, 120])).toBe(1)
  })

  it('composites a translucent color over its background first', () => {
    expect(composite([0, 0, 0, 0.6], [255, 255, 255])).toEqual([102, 102, 102])
    expect(toHex([102, 102, 102])).toBe('#666666')
  })
})
