import { nextTabIndex } from '@/blocks/changelog/_utils/nextTabIndex'

describe('nextTabIndex', () => {
  it('moves with arrows and wraps around', () => {
    expect(nextTabIndex('ArrowRight', 0, 2)).toBe(1)
    expect(nextTabIndex('ArrowRight', 1, 2)).toBe(0)
    expect(nextTabIndex('ArrowLeft', 0, 2)).toBe(1)
  })

  it('jumps with Home and End and ignores other keys', () => {
    expect(nextTabIndex('Home', 1, 3)).toBe(0)
    expect(nextTabIndex('End', 0, 3)).toBe(2)
    expect(nextTabIndex('Enter', 0, 3)).toBeUndefined()
  })
})
