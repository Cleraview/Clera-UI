import type { NavigationMenuItemDef } from '@clera/ui'
import { DrawerLabel } from '~/components/layout/menu/DrawerLabel'

const slug = (label: string) => label.trim().toLowerCase().replace(/\s+/g, '-')

export const withDrawerLabels = (
  items: NavigationMenuItemDef[],
  open: boolean
): NavigationMenuItemDef[] =>
  items.map((item, index) =>
    typeof item.label === 'string'
      ? {
          ...item,
          value: item.value ?? slug(item.label),
          label: (
            <DrawerLabel
              text={item.label}
              index={index}
              count={items.length}
              open={open}
            />
          ),
        }
      : item
  )
