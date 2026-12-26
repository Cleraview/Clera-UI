import type React from 'react'

export interface NavigationMenuLinkProps {
  href: string
  className?: string
  children?: React.ReactNode
  onClick?: React.MouseEventHandler<HTMLAnchorElement>
  'aria-current'?: React.AriaAttributes['aria-current']
}

export type NavigationMenuLinkComponent =
  | 'a'
  | React.ComponentType<NavigationMenuLinkProps>

export interface NavigationMenuClassNames {
  root?: string
  container?: string
  header?: string
  section?: string
  sectionTitle?: string
  group?: string
  groupTitle?: string
  groupLink?: string
  list?: string
  trigger?: string
  link?: string
  viewport?: string
  content?: string
  grid?: string
  card?: string
  preview?: string
  cardTitle?: string
  cardDescription?: string
  footer?: string
}

export interface NavigationMenuCardDef {
  title: React.ReactNode
  href?: string
  description?: React.ReactNode
  preview?: React.ReactNode
  icon?: React.ReactNode
  badge?: React.ReactNode
  key?: string
}

export interface NavigationMenuLinkDef {
  title: React.ReactNode
  href?: string
  description?: React.ReactNode
  icon?: React.ReactNode
  badge?: React.ReactNode
  key?: string
}

export interface NavigationMenuGroupDef {
  title: React.ReactNode
  items: NavigationMenuLinkDef[]
  key?: string
}

export interface NavigationMenuFooterDef {
  label: React.ReactNode
  href?: string
  badge?: React.ReactNode
}

export type NavigationMenuColumns = 1 | 2 | 3 | 4

export interface NavigationMenuItemDef {
  label: React.ReactNode
  value?: string
  href?: string
  items?: NavigationMenuCardDef[]
  groups?: NavigationMenuGroupDef[]
  groupsTitle?: React.ReactNode
  itemsTitle?: React.ReactNode
  title?: React.ReactNode
  description?: React.ReactNode
  content?: React.ReactNode
  drawerContent?: React.ReactNode
  footer?: NavigationMenuFooterDef
  badge?: React.ReactNode
  icon?: React.ReactNode
  columns?: NavigationMenuColumns
  renderItem?: (item: NavigationMenuCardDef, index: number) => React.ReactNode
  classNames?: NavigationMenuClassNames
}

export type NavigationMenuAlign = 'start' | 'center' | 'end'

export type NavigationMenuVariant = 'outlined' | 'elevated'

export type NavigationMenuLayout = 'dropdown' | 'mega'
