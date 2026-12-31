import { resolveOffset } from '../resolveOffset'

describe('resolveOffset', () => {
  it('keeps pixels and turns a percentage into pixels', () => {
    expect(resolveOffset(64, 800)).toBe(64)
    expect(resolveOffset('50%', 800)).toBe(400)
  })
})
