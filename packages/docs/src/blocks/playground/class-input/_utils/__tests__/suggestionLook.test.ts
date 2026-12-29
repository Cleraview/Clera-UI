import { highlightParts, isTextSwatch, matchSummary } from '..'

describe('suggestion look', () => {
  it('shows text colors as a letter sample', () => {
    expect(isTextSwatch('text-ds-default')).toBe(true)
    expect(isTextSwatch('hover:caret-red-500')).toBe(true)
    expect(isTextSwatch('bg-ds-primary-bold')).toBe(false)
  })

  it('summarizes how many matches are shown', () => {
    expect(matchSummary(1, 1)).toBe('1 match')
    expect(matchSummary(3, 3)).toBe('3 matches')
    expect(matchSummary(40, 312)).toBe(
      'Showing 40 of 312 matches. Keep typing or scroll for more.'
    )
  })
})

describe('close match summary', () => {
  it('names the typed text for close matches', () => {
    expect(matchSummary(40, 231, 'ed00')).toBe(
      'Close matches for "ed00". Showing 40 of 231.'
    )
    expect(matchSummary(3, 3, 'ed00')).toBe(
      'Close matches for "ed00". 3 matches.'
    )
  })

  it('keeps the plain count otherwise', () => {
    expect(matchSummary(6, 6)).toBe('6 matches')
  })
})

describe('highlightParts', () => {
  it('groups matched and plain letters', () => {
    expect(highlightParts('bg-red-500', [4, 5, 8, 9])).toEqual([
      { text: 'bg-r', isMatch: false },
      { text: 'ed', isMatch: true },
      { text: '-5', isMatch: false },
      { text: '00', isMatch: true },
    ])
  })

  it('returns one plain part without matches', () => {
    expect(highlightParts('flex')).toEqual([{ text: 'flex', isMatch: false }])
  })
})
