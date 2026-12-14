import { dedent } from '../dedent'

describe('dedent', () => {
  it('removes the smallest shared indent', () => {
    expect(dedent('    a\n      b\n    c')).toBe('a\n  b\nc')
  })

  it('ignores blank lines when measuring the indent', () => {
    expect(dedent('    a\n\n    b')).toBe('a\n\nb')
  })

  it('trims leading blank lines and trailing whitespace', () => {
    expect(dedent('\n\n  a\n  b\n   ')).toBe('a\nb')
  })

  it('turns tabs into two spaces', () => {
    expect(dedent('\ta\n\t\tb')).toBe('a\n  b')
  })

  it('returns empty text as it is', () => {
    expect(dedent('')).toBe('')
  })
})
