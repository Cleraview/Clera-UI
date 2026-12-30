import { shouldUseRegions } from '@/components/accordion/_utils'

describe('shouldUseRegions', () => {
  it('uses regions for up to six panels', () => {
    expect(shouldUseRegions(6)).toBe(true)
    expect(shouldUseRegions(7)).toBe(false)
  })
})
