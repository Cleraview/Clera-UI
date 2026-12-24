import type { MarkdownNode } from '@/utils/changelogData'

export const plainText = (nodes: MarkdownNode[]): string =>
  nodes
    .map(node => node.value ?? plainText(node.children ?? []))
    .join(' ')
    .replace(/\s+/g, ' ')
    .trim()
