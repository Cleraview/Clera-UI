import { nearness } from '../nearness'

describe('nearness', () => {
  it('is 1 under the pointer and 0 out of reach', () => {
    expect(nearness(0, 60)).toBe(1)
    expect(nearness(60, 60)).toBe(0)
    expect(nearness(-200, 60)).toBe(0)
  })

  it('fades the same way above and below the pointer', () => {
    expect(nearness(30, 60)).toBe(0.25)
    expect(nearness(-30, 60)).toBe(0.25)
  })
})
