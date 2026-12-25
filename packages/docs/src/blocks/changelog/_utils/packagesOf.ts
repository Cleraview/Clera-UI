import type { Changelog } from '@/utils/changelog/changelogData'

export const packagesOf = (changelog: Changelog) =>
  [
    ...new Set([
      ...changelog.upcoming.flatMap(entry => entry.packages),
      ...changelog.releases.map(release => release.package),
    ]),
  ].sort()
