import {
  FAMILIES,
  familyOf,
  hexOf,
  labelContrast,
  TONES,
  tonesByHue,
  usageCount,
} from '@/pages/foundations/color/_utils/palette'

describe('palette data', () => {
  it('has 13 families with 11 steps each', () => {
    expect(FAMILIES).toHaveLength(13)
    for (const family of FAMILIES) expect(family.steps).toHaveLength(11)
  })

  it('finds a family by name', () => {
    expect(familyOf('violet')?.steps[0].step).toBe('50')
    expect(familyOf('nope')).toBeUndefined()
  })

  it('keeps every tone when sorting by hue', () => {
    expect(tonesByHue()).toHaveLength(TONES.length)
  })
})

describe('hexOf', () => {
  it('turns oklch into uppercase hex', () => {
    expect(hexOf('oklch(100% 0 0)')).toBe('#FFFFFF')
    expect(hexOf('#7008e7')).toBe('#7008E7')
  })
})

describe('labelContrast', () => {
  it('picks the ink with the higher ratio', () => {
    expect(labelContrast('#ffffff')).toEqual({ ink: 'black', ratio: 21 })
    expect(labelContrast('#000000')).toEqual({ ink: 'white', ratio: 21 })
    expect(labelContrast('#7008e7').ink).toBe('white')
  })
})

describe('usageCount', () => {
  it('counts tokens used in either theme once', () => {
    expect(usageCount({ light: ['--a', '--b'], dark: ['--b', '--c'] })).toBe(3)
    expect(usageCount({ light: [], dark: [] })).toBe(0)
  })
})
