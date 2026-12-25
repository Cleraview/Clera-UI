import type { Release } from '@/utils/changelog/changelogData'

export interface MajorGroup {
  key: string
  releases: Release[]
}

const majorOf = (version: string) => `${version.split('.')[0] ?? version}.x`

export const majorGroups = (releases: Release[]): MajorGroup[] => {
  const groups: MajorGroup[] = []
  for (const release of releases) {
    const key = majorOf(release.version)
    const last = groups.at(-1)
    if (last?.key === key) last.releases.push(release)
    else groups.push({ key, releases: [release] })
  }
  return groups
}
