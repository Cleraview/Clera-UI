import type { LandingGroup } from '@/blocks/landing/_utils/groupPages'

export const heroPicks = (
  groups: LandingGroup[],
  count: number,
  usable: (name: string) => boolean
) =>
  groups
    .map(group => group.pages.find(page => usable(page.name)))
    .filter(page => page !== undefined)
    .slice(0, count)
