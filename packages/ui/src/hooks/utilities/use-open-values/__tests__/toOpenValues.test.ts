import { toOpenValues } from '..'

describe('toOpenValues', () => {
  it('keeps undefined so the accordion stays uncontrolled', () => {
    expect(toOpenValues(undefined)).toBeUndefined()
  })

  it('turns an empty single value into no open items', () => {
    expect(toOpenValues('')).toEqual([])
  })

  it('wraps a single value', () => {
    expect(toOpenValues('billing')).toEqual(['billing'])
  })

  it('keeps a list of values', () => {
    expect(toOpenValues(['billing', 'security'])).toEqual([
      'billing',
      'security',
    ])
  })
})
