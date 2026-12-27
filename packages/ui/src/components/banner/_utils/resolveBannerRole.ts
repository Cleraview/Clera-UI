import type { ElementVariant } from '@/components/_core/element-config'
import type { BannerRole } from '@/components/banner/types'

const URGENT_VARIANTS: ReadonlySet<ElementVariant> = new Set([
  'warning',
  'outlineWarning',
  'destructive',
  'outlineDestructive',
])

export const resolveBannerRole = (
  variant: ElementVariant,
  role?: BannerRole
): BannerRole => {
  if (role) return role
  return URGENT_VARIANTS.has(variant) ? 'alert' : 'status'
}
