import type { Release } from '@/utils/changelog/changelogData'
import { hasBreaking } from '@/blocks/changelog/_utils/hasBreaking'
import { majorGroups } from '@/blocks/changelog/_utils/majorGroups'

export const UNRELEASED_OPTION = 'unreleased'

export const jumpOptions = (releases: Release[], upcoming: number) => [
  ...(upcoming > 0 ? [{ value: UNRELEASED_OPTION, label: 'Unreleased' }] : []),
  ...majorGroups(releases).flatMap(group =>
    group.releases.map(release => ({
      value: release.id,
      label: hasBreaking(release)
        ? `${release.version} (breaking)`
        : release.version,
      group: group.key,
    }))
  ),
]
