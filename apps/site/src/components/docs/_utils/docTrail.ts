import type { DocNavItem, DocNavSection } from '~/content/nav'

export interface DocCrumb {
  label: string
  href?: string
}

const crumb = ({ label, href }: DocCrumb): DocCrumb => ({ label, href })

const itemTrail = (
  items: readonly DocNavItem[],
  href: string
): DocCrumb[] | undefined => {
  for (const item of items) {
    if (item.href === href) return [crumb(item)]
    const inner = item.children && itemTrail(item.children, href)
    if (inner) return [crumb(item), ...inner]
  }
  return undefined
}

export const docTrail = (
  sections: readonly DocNavSection[],
  href: string
): DocCrumb[] => {
  for (const section of sections) {
    const head = section.label
      ? [crumb({ ...section, label: section.label })]
      : []
    if (section.label && section.href === href) return head
    const trail = itemTrail(section.items, href)
    if (trail) return [...head, ...trail]
  }
  return []
}
