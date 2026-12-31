import { flattenIds } from '@/components/scroll-spy/_utils'

describe('flattenIds', () => {
  it('lists nested ids in reading order', () => {
    expect(
      flattenIds([
        { id: 'one', label: 'One', children: [{ id: 'two', label: 'Two' }] },
        { id: 'three', label: 'Three' },
      ])
    ).toEqual(['one', 'two', 'three'])
  })
})
