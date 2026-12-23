import { Badge, type TreeNavItem, type TreeNavSection } from '@clera/ui'
import { DOC_STATUSES } from '@clera/docs/utils/status'
import type { DocNavItem, DocNavSection } from '~/content/nav'

const BADGE_VARIANTS = {
  primary: 'outlinePrimary',
  info: 'outlineInfo',
  warning: 'outlineWarning',
  light: 'outlineLight',
  destructive: 'outlineDestructive',
} as const

const toItem = ({ status, children, ...item }: DocNavItem): TreeNavItem => {
  const definition = status ? DOC_STATUSES[status] : undefined
  return {
    ...item,
    badge: definition && (
      <Badge size="sm" variant={BADGE_VARIANTS[definition.tone]}>
        {definition.label}
      </Badge>
    ),
    children: children?.map(toItem),
  }
}

export const toTreeSections = (sections: DocNavSection[]): TreeNavSection[] =>
  sections.map(section => ({ ...section, items: section.items.map(toItem) }))

export const findLabel = (
  items: readonly DocNavItem[],
  href: string
): string | undefined => {
  for (const item of items) {
    if (item.href === href) return item.label
    const inner = item.children && findLabel(item.children, href)
    if (inner) return inner
  }
  return undefined
}
