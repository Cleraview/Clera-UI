import { sameColumns, sameLineTokens } from '../sameLineTokens'

const token = (content: string, ...types: string[]) => ({ content, types })

describe('sameLineTokens', () => {
  it('treats rebuilt tokens with the same content as the same line', () => {
    expect(
      sameLineTokens(
        [token('"header"', 'property'), token(': ', 'operator')],
        [token('"header"', 'property'), token(': ', 'operator')]
      )
    ).toBe(true)
  })

  it('sees a changed word or token type', () => {
    expect(
      sameLineTokens([token('"p-2"', 'string')], [token('"p-4"', 'string')])
    ).toBe(false)
    expect(
      sameLineTokens([token('true', 'boolean')], [token('true', 'string')])
    ).toBe(false)
    expect(sameLineTokens([token('{')], [token('{'), token('}')])).toBe(false)
  })
})

describe('sameColumns', () => {
  it('compares fold marker columns by value', () => {
    expect(sameColumns([2, 4], [2, 4])).toBe(true)
    expect(sameColumns([2, 4], [2])).toBe(false)
  })
})
