import { isTextSwatch, matchSummary } from '..'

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
