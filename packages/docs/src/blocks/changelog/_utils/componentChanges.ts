import type { Changelog } from '@/utils/changelog/changelogData'

export const componentChanges = (
  changelog: Changelog,
  id: string
): Changelog => ({
  components: changelog.components,
  upcoming: changelog.upcoming.filter(entry => entry.components.includes(id)),
  releases: changelog.releases
    .map(release => ({
      ...release,
      entries: release.entries.filter(entry => entry.components.includes(id)),
    }))
    .filter(release => release.entries.length > 0),
})
