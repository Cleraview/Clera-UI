import type { NavigationMenuItemDef } from './types'

export const itemValue = (item: NavigationMenuItemDef, index: number) =>
  item.value ??
  (typeof item.label === 'string'
    ? item.label.trim().toLowerCase().replace(/\s+/g, '-')
    : `item-${index}`)

export const isItemActive = (
  item: NavigationMenuItemDef,
  activeHref: string | undefined
) =>
  Boolean(
    activeHref &&
    (item.href === activeHref ||
      item.items?.some(card => card.href === activeHref) ||
      item.groups?.some(group =>
        group.items.some(link => link.href === activeHref)
      ))
  )
