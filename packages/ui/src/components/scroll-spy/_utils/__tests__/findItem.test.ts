import { findItem } from '../findItem'

const ITEMS = [
  { id: 'one', label: 'One', children: [{ id: 'two', label: 'Two' }] },
  { id: 'three', label: 'Three' },
]

describe('findItem', () => {
  it('finds items on every level', () => {
    expect(findItem(ITEMS, 'two')?.label).toBe('Two')
    expect(findItem(ITEMS, 'three')?.label).toBe('Three')
  })

  it('returns undefined without a match', () => {
    expect(findItem(ITEMS, 'missing')).toBeUndefined()
    expect(findItem(ITEMS, null)).toBeUndefined()
  })
})
