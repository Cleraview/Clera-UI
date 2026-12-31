import type { BannerRole, BannerVariant } from '@/components/banner/types'

const URGENT_VARIANTS: ReadonlySet<BannerVariant> = new Set([
  'warning',
  'destructive',
])

export const resolveBannerRole = (
  variant: BannerVariant,
  role?: BannerRole
): BannerRole => {
  if (role) return role
  return URGENT_VARIANTS.has(variant) ? 'alert' : 'status'
}
