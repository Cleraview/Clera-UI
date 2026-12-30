import { addableFields, presentKeys } from '../objectFieldKeys'

describe('presentKeys', () => {
  it('lists keys with a value and ignores non objects', () => {
    expect(presentKeys({ title: 'Hi', gone: undefined, count: 0 })).toEqual([
      'title',
      'count',
    ])
    expect(presentKeys('text')).toEqual([])
  })
})

describe('addableFields', () => {
  it('offers sibling and config keys once, skipping present and read only ones', () => {
    const keys = addableFields(
      [{ title: 'A', icon: () => null }, { href: '#' }],
      {
        href: { kind: 'string' },
        badge: { kind: 'number' },
        secret: { readOnly: true },
      },
      ['title']
    ).map(field => field.key)
    expect(keys).toEqual(['href', 'badge'])
  })
})
