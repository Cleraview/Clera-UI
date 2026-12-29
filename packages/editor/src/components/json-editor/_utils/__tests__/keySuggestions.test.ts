import { keyOptionsAt } from '../keyOptionsAt'
import { keySuggestions, keySurroundings } from '../keySuggestions'
import { buildJsonRules, type JsonKeyCursor } from '../json'

const slotRules = buildJsonRules(
  { $keys: { options: ['header', 'title', 'content'], strict: true } },
  'Partial<Record<AccordionSlot, string>>'
)

const cursor = (overrides: Partial<JsonKeyCursor> = {}): JsonKeyCursor => ({
  kind: 'key',
  path: [],
  start: 2,
  end: 2,
  typed: '',
  isQuoted: false,
  ...overrides,
})

describe('keyOptionsAt', () => {
  it('lists the record keys that are not used yet', () => {
    const options = keyOptionsAt({
      draft: { header: 'py-2' },
      path: [],
      fields: {},
      rules: slotRules,
      isList: false,
    })
    expect(options.map(option => option.key)).toEqual(['title', 'content'])
    expect(options[0].types).toEqual(['string'])
  })

  it('keeps the key under the cursor so it can be swapped', () => {
    const options = keyOptionsAt({
      draft: { header: 'py-2' },
      path: [],
      fields: {},
      rules: slotRules,
      isList: false,
      currentKey: 'header',
    })
    expect(options.map(option => option.key)).toContain('header')
  })
})

describe('keySuggestions', () => {
  const options = [
    { key: 'title', types: ['string' as const] },
    { key: 'items', types: ['array' as const] },
    { key: 'count', types: ['number' as const, 'string' as const] },
  ]

  it('lists every key sorted when nothing is typed', () => {
    const result = keySuggestions(cursor(), options, 40)
    expect(result.items.map(item => item.value)).toEqual([
      'count',
      'items',
      'title',
    ])
    expect(result.items[2]).toMatchObject({ source: 'key', detail: 'String' })
  })

  it('filters by what is typed, prefix first', () => {
    const result = keySuggestions(cursor({ typed: 'it' }), options, 40)
    expect(result.items.map(item => item.value)).toEqual(['items', 'title'])
  })

  it('inserts a full entry with the caret where the value goes', () => {
    const [count, items, title] = keySuggestions(cursor(), options, 40).items
    expect(title.insert).toEqual({ text: '"title": ""', caret: 10 })
    expect(items.insert).toEqual({ text: '"items": []', caret: 10 })
    expect(count.insert).toEqual({ text: '"count": ', caret: 9 })
  })

  it('only swaps the name when the key already has a value', () => {
    const result = keySuggestions(
      cursor({ isQuoted: true, typed: 'ti', start: 3, end: 5 }),
      options,
      40,
      { hasValue: true, hasClosingQuote: true }
    )
    expect(result.items[0].insert).toEqual({ text: 'title', caret: 5 })
    expect(result.fragment).toMatchObject({ start: 3, end: 5 })
  })

  it('replaces the quotes with a full entry when the key has no value', () => {
    const result = keySuggestions(
      cursor({ isQuoted: true, start: 3, end: 3 }),
      options,
      40,
      { hasValue: false, hasClosingQuote: true }
    )
    expect(result.fragment).toMatchObject({ start: 2, end: 4 })
    expect(result.items[2].insert).toEqual({ text: '"title": ""', caret: 10 })
  })

  it('leaves the line end alone when the closing quote is missing', () => {
    const result = keySuggestions(
      cursor({ isQuoted: true, typed: 'ti', start: 3, end: 5 }),
      options,
      40,
      { hasValue: false, hasClosingQuote: false }
    )
    expect(result.fragment).toMatchObject({ start: 2, end: 5 })
  })
})

describe('keySurroundings', () => {
  const quoted = (text: string) => {
    const start = text.indexOf('"') + 1
    return cursor({ isQuoted: true, start, end: text.indexOf('"', start) })
  }

  it('sees an empty pair of quotes with nothing after it', () => {
    const text = '{\n ""\n}'
    expect(keySurroundings(text, quoted(text))).toEqual({
      hasValue: false,
      hasClosingQuote: true,
    })
  })

  it('sees a colon after the key', () => {
    const text = '{\n "ti" : 1}'
    expect(keySurroundings(text, quoted(text))).toEqual({
      hasValue: true,
      hasClosingQuote: true,
    })
  })
})
