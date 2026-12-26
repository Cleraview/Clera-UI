import type { ChangeEntry } from '@/utils/changelog/changelogData'
import { CHANGE_TYPES } from '@/blocks/changelog/_utils/changeTypes'

const rank = (entry: ChangeEntry) =>
  CHANGE_TYPES.findIndex(info => info.type === entry.type)

export const sortByType = (entries: ChangeEntry[]) =>
  [...entries].sort((left, right) => rank(left) - rank(right))
