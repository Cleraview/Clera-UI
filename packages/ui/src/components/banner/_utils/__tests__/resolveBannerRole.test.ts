import { resolveBannerRole } from '@/components/banner/_utils/resolveBannerRole'

describe('resolveBannerRole', () => {
  it('uses alert for warning and destructive variants', () => {
    expect(resolveBannerRole('warning')).toBe('alert')
    expect(resolveBannerRole('outlineWarning')).toBe('alert')
    expect(resolveBannerRole('destructive')).toBe('alert')
    expect(resolveBannerRole('outlineDestructive')).toBe('alert')
    expect(resolveBannerRole('subtleWarning')).toBe('alert')
    expect(resolveBannerRole('subtleDestructive')).toBe('alert')
  })

  it('uses status for every other variant', () => {
    expect(resolveBannerRole('primary')).toBe('status')
    expect(resolveBannerRole('outlineSuccess')).toBe('status')
    expect(resolveBannerRole('ghost')).toBe('status')
    expect(resolveBannerRole('subtleInfo')).toBe('status')
  })

  it('keeps an explicit role', () => {
    expect(resolveBannerRole('destructive', 'region')).toBe('region')
    expect(resolveBannerRole('primary', 'alert')).toBe('alert')
  })
})
