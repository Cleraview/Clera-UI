import type { ScrollSpyItem } from '@/components/scroll-spy/types'

export const flattenIds = (items: ScrollSpyItem[]): string[] =>
  items.flatMap(({ id, children = [] }) => [id, ...flattenIds(children)])
