import type { Release } from '@/utils/changelog/changelogData'
import { packageLabel } from '@/blocks/changelog/_utils/packageLabel'

export const ALL_VERSIONS = 'all'

export const versionOptions = (releases: Release[]) => [
  { value: ALL_VERSIONS, label: 'All versions' },
  ...releases.map(release => ({
    value: release.id,
    label: release.version,
    group: packageLabel(release.package),
  })),
]
