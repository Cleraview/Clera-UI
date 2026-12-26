import type { Changelog } from '@/utils/changelog/changelogData'

export const ALL_COMPONENTS = 'all'

const groupOf = (title: string) => title.split('/')[0]

export const componentOptions = (changelog: Changelog) => {
  const used = new Set(
    [
      ...changelog.upcoming,
      ...changelog.releases.flatMap(release => release.entries),
    ].flatMap(entry => entry.components)
  )
  return [
    { value: ALL_COMPONENTS, label: 'All components' },
    ...Object.values(changelog.components)
      .filter(page => used.has(page.id))
      .sort((left, right) => left.title.localeCompare(right.title))
      .map(page => ({
        value: page.id,
        label: page.label,
        group: groupOf(page.title),
      })),
  ]
}
