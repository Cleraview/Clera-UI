import { isRenderable } from '@/components/status-hint/_utils'

describe('isRenderable', () => {
  it.each([undefined, null, false, true, ''])('is false for %p', node => {
    expect(isRenderable(node)).toBe(false)
  })

  it.each([0, 'Synced', ['a']])('is true for %p', node => {
    expect(isRenderable(node)).toBe(true)
  })
})
