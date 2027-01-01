import type { DropdownItemDef } from '@/components/dropdown-menu'

export const toMenuItems = (items: DropdownItemDef[]): DropdownItemDef[] =>
  items.map(item =>
    typeof item === 'string' ? { label: item, value: item } : item
  )
