import { addValue, removeValue } from '@/components/collapsible/_utils'

describe('addValue', () => {
  it('adds a value once', () => {
    expect(addValue(['a'], 'b')).toEqual(['a', 'b'])
  })

  it('keeps the same list when the value is already there', () => {
    const values = ['a']
    expect(addValue(values, 'a')).toBe(values)
  })
})

describe('removeValue', () => {
  it('removes the value', () => {
    expect(removeValue(['a', 'b'], 'a')).toEqual(['b'])
  })

  it('keeps the same list when the value is missing', () => {
    const values = ['a']
    expect(removeValue(values, 'b')).toBe(values)
  })
})
