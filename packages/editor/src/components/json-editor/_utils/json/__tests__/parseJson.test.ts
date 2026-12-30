import { parseJson, positionOf } from '../parseJson'

describe('parseJson', () => {
  it('parses valid JSON and records where each key starts', () => {
    const parsed = parseJson('{\n  "header": "p-2",\n  "list": [1, 2]\n}')
    expect(parsed.error).toBeUndefined()
    expect(parsed.value).toEqual({ header: 'p-2', list: [1, 2] })
    expect(positionOf(parsed.positions, ['list'])).toEqual({
      line: 3,
      column: 3,
    })
    expect(positionOf(parsed.positions, ['list', 1])).toEqual({
      line: 3,
      column: 15,
    })
  })

  it.each([
    ['{\n  "a": 1\n  "b": 2\n}', 2, 'Missing comma after "a"'],
    ['{\n  "a": 1,\n}', 3, 'Remove the comma before }'],
    [
      '{ header: "p-2" }',
      1,
      'Put the key header in double quotes, like "header"',
    ],
    ['{ "a": \'x\' }', 1, 'Text needs double quotes'],
    [
      '{ "a": tru }',
      1,
      'Unknown value tru. Put text in double quotes, like "tru"',
    ],
    ['{ "a": "x }', 1, 'Missing closing quote'],
    ['{ "a": 1', 1, 'Missing } to close the object'],
    ['[1, 2,]', 1, 'Remove the comma before ]'],
    ['{ "a": 1, "a": 2 }', 1, '"a" is set twice'],
    ['{} {}', 1, 'Unexpected "{" after the end'],
    ['   ', 1, 'Enter a JSON value'],
  ])('explains %j', (text, line, message) => {
    const { error } = parseJson(text)
    expect(error).toMatchObject({ line, message })
  })

  it('keeps a __proto__ key as plain data', () => {
    const { value } = parseJson('{ "__proto__": "x" }')
    expect(Object.getPrototypeOf(value)).toBe(Object.prototype)
    expect(Object.keys(value as object)).toEqual(['__proto__'])
  })
})
