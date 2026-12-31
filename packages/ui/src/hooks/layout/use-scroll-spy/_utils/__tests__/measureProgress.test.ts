import { measureProgress } from '../measureProgress'

describe('measureProgress', () => {
  it('starts with the first section before any is reached', () => {
    expect(measureProgress([100, 500], false)).toEqual({
      index: 0,
      progress: 0,
      distanceToNext: 500,
    })
  })

  it('returns the last section that reached the line', () => {
    expect(measureProgress([-400, 0, 300], false)).toEqual({
      index: 1,
      progress: 0,
      distanceToNext: 300,
    })
  })

  it('tells how far the way to the next section is', () => {
    expect(measureProgress([-100, 300], false).progress).toBe(0.25)
    expect(measureProgress([-300, 100], false).progress).toBe(0.75)
  })

  it('has nothing next at the end of the page', () => {
    expect(measureProgress([-400, 100, 300], true)).toEqual({
      index: 2,
      progress: 0,
      distanceToNext: null,
    })
  })
})
