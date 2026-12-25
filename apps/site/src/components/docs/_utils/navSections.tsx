import { Badge, type TreeNavItem, type TreeNavSection } from '@clera/ui'
import { DOC_STATUSES } from '@clera/docs/utils/notices/status'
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
