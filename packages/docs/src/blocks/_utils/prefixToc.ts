import type { TOCItem } from '@/blocks/TableOfContents'

export const prefixToc = (items: TOCItem[], idPrefix: string): TOCItem[] =>
  items.map(item => ({
    ...item,
    id: `${idPrefix}-${item.id}`,
    children: item.children ? prefixToc(item.children, idPrefix) : undefined,
  }))
