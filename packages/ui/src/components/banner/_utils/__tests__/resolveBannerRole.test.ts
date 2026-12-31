import { resolveBannerRole } from '@/components/banner/_utils/resolveBannerRole'

describe('resolveBannerRole', () => {
  it('uses alert for warning and destructive variants', () => {
    expect(resolveBannerRole('warning')).toBe('alert')
    expect(resolveBannerRole('destructive')).toBe('alert')
  })

  it('uses status for every other variant', () => {
    expect(resolveBannerRole('primary')).toBe('status')
    expect(resolveBannerRole('light')).toBe('status')
  })

  it('keeps an explicit role', () => {
    expect(resolveBannerRole('destructive', 'region')).toBe('region')
    expect(resolveBannerRole('primary', 'alert')).toBe('alert')
  })
})
