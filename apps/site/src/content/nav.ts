export type DocStatus =
  | 'new'
  | 'updated'
  | 'beta'
  | 'experimental'
  | 'deprecated'

export interface DocNavItem {
  id: string
  label: string
  href?: string
  disabled?: boolean
  status?: DocStatus
  children?: DocNavItem[]
}

export interface DocNavSection {
  id: string
  label?: string
  href?: string
  collapsible?: boolean
  items: DocNavItem[]
}
