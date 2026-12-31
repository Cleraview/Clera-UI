import type { ScrollSpyItem } from '../types'

export const findItem = (
  items: ScrollSpyItem[],
  id: string | null
): ScrollSpyItem | undefined => {
  for (const item of items) {
    if (item.id === id) return item
    const nested = item.children && findItem(item.children, id)
    if (nested) return nested
  }
  return undefined
}
