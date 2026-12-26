import type {
  ChangeEntry,
  Changelog,
  ChangeType,
} from '@/utils/changelog/changelogData'
import { plainText } from '@/blocks/changelog/_utils/plainText'

export interface ChangelogFilter {
  pkg?: string
  type?: ChangeType
  query?: string
  version?: string
  component?: string
}

export const isFiltering = ({
  pkg,
  type,
  query,
  version,
  component,
}: ChangelogFilter) =>
  Boolean(pkg || type || version || component || query?.trim())

const matches = (
  entry: ChangeEntry,
  { pkg, type, query, component }: ChangelogFilter
) => {
  if (pkg && !entry.packages.includes(pkg)) return false
  if (component && !entry.components.includes(component)) return false
  if (type && entry.type !== type) return false
  const words = query?.trim().toLowerCase()
  return !words || plainText(entry.summary).toLowerCase().includes(words)
}

export const filterChangelog = (
  changelog: Changelog,
  filter: ChangelogFilter
): Changelog => ({
  components: changelog.components,
  upcoming: filter.version
    ? []
    : changelog.upcoming.filter(entry => matches(entry, filter)),
  releases: changelog.releases
    .filter(release => !filter.pkg || release.package === filter.pkg)
    .filter(release => !filter.version || release.id === filter.version)
    .map(release => ({
      ...release,
      entries: release.entries.filter(entry => matches(entry, filter)),
    }))
    .filter(release => release.entries.length > 0),
})

export const countChanges = (changelog: Changelog) =>
  changelog.upcoming.length +
  changelog.releases.reduce((sum, release) => sum + release.entries.length, 0)
