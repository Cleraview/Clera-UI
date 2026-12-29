import { jsonCursorAt } from '..'

const at = (marked: string) => {
  const offset = marked.indexOf('|')
  return jsonCursorAt(
    marked.slice(0, offset) + marked.slice(offset + 1),
    offset
  )
}

describe('jsonCursorAt', () => {
  it('finds a key being typed and its object path', () => {
    expect(at('{\n  "hea|der": "py-2"\n}')).toMatchObject({
      kind: 'key',
      path: [],
      typed: 'hea',
      isQuoted: true,
    })
  })

  it('finds an empty key spot after a comma or brace', () => {
    expect(at('{\n  "a": 1,\n  |\n}')).toMatchObject({
      kind: 'key',
      path: [],
      typed: '',
      isQuoted: false,
    })
    expect(at('{|}')).toMatchObject({ kind: 'key', typed: '' })
  })

  it('reads a bare word as a key being typed', () => {
    const marked = '{ hea| }'
    expect(at(marked)).toMatchObject({
      kind: 'key',
      typed: 'hea',
      start: 2,
      end: 5,
    })
  })

  it('finds a string value with its key', () => {
    expect(at('{ "header": "py-2 b|g" }')).toMatchObject({
      kind: 'value',
      key: 'header',
      path: [],
      start: 13,
    })
  })

  it('builds the path through nested objects and arrays', () => {
    expect(at('[{ "a": 1 }, { "slots": { | } }]')).toMatchObject({
      kind: 'key',
      path: [1, 'slots'],
    })
    expect(at('{ "items": [1, { "label": "x|" }] }')).toMatchObject({
      kind: 'value',
      key: 'label',
      path: ['items', 1],
    })
  })

  it('works while the rest of the code is broken', () => {
    expect(at('{ "a": "x", "b|')).toMatchObject({ kind: 'key', typed: 'b' })
  })

  it('returns nothing on numbers, colons or after a value', () => {
    expect(at('{ "a": 1|2 }')).toBeNull()
    expect(at('{ "a"|: 1 }')).toBeNull()
    expect(at('{ "a": "x" | }')).toBeNull()
  })
})
