import type { ChangeEntry } from '@/utils/changelog/changelogData'
import { groupByType } from '@/blocks/changelog/_utils/groupByType'

export const changeCounts = (entries: ChangeEntry[]) =>
  groupByType(entries)
    .map(
      ({ info, entries: items }) =>
        `${items.length} ${items.length === 1 ? info.one : info.label.toLowerCase()}`
    )
    .join(', ')
