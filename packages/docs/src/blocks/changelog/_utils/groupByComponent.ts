import type {
  ChangeEntry,
  ComponentPage,
} from '@/utils/changelog/changelogData'
import { sortByType } from '@/blocks/changelog/_utils/sortByType'

export const MIN_GROUP_SIZE = 2

export interface ComponentGroup {
  id: string
  label: string
  entries: ChangeEntry[]
}

export const groupByComponent = (
  entries: ChangeEntry[],
  pages: Record<string, ComponentPage>
) => {
  const counts = new Map<string, number>()
  for (const entry of entries)
    for (const id of entry.components)
      if (pages[id]) counts.set(id, (counts.get(id) ?? 0) + 1)

  const owners = new Map<string, ChangeEntry[]>()
  const rest: ChangeEntry[] = []
  for (const entry of entries) {
    const owner = entry.components
      .filter(id => (counts.get(id) ?? 0) >= MIN_GROUP_SIZE)
      .sort(
        (left, right) => (counts.get(right) ?? 0) - (counts.get(left) ?? 0)
      )[0]
    if (owner) owners.set(owner, [...(owners.get(owner) ?? []), entry])
    else rest.push(entry)
  }

  const grouped = [...owners].map(([id, items]) => ({
    id,
    label: pages[id].label,
    entries: sortByType(items),
  }))
  const singles = grouped.filter(group => group.entries.length < MIN_GROUP_SIZE)
  const groups = grouped
    .filter(group => group.entries.length >= MIN_GROUP_SIZE)
    .sort(
      (left, right) =>
        right.entries.length - left.entries.length ||
        left.label.localeCompare(right.label)
    )

  return {
    groups,
    rest: sortByType([...singles.flatMap(group => group.entries), ...rest]),
  }
}
