import type { Release } from '@/utils/changelog/changelogData'

export const UNDATED = 'Undated'

export const groupByYear = (releases: Release[]) => {
  const groups = new Map<string, Release[]>()
  for (const release of releases) {
    const year = release.date?.slice(0, 4) ?? UNDATED
    groups.set(year, [...(groups.get(year) ?? []), release])
  }
  return [...groups].map(([year, items]) => ({ year, releases: items }))
}
