import type { ChangeEntry } from '@/utils/changelog/changelogData'
import { CHANGE_TYPES } from '@/blocks/changelog/_utils/changeTypes'

export const groupByType = (entries: ChangeEntry[]) =>
  CHANGE_TYPES.map(info => ({
    info,
    entries: entries.filter(entry => entry.type === info.type),
  })).filter(group => group.entries.length > 0)
