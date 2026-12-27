'use client'

import { forwardRef } from 'react'
import { GoChevronDown } from 'react-icons/go'
import { Dropdown } from '@/components/dropdown-menu'
import { cn } from '@/utils/tailwind'
import { useToolbar } from '@/contexts/toolbar/ToolbarContext'
import { styles } from '@/components/toolbar/styles'
import { ToolbarButton } from '@/components/toolbar/ToolbarButton'
import type { ToolbarMenuProps } from '@/components/toolbar/types'

export const ToolbarMenu = forwardRef<HTMLButtonElement, ToolbarMenuProps>(
  (
    {
      icon,
      label,
      items,
      align = 'start',
      onSelect,
      children,
      className,
      ...props
    },
    ref
  ) => {
    useToolbar('Toolbar.Menu')
    return (
      <Dropdown
        items={items}
        align={align}
        onSelect={value => onSelect?.(value)}
        trigger={
          <ToolbarButton
            ref={ref}
            label={label}
            icon={icon}
            aria-label={children ? undefined : label}
            className={cn(styles.menuItem, className)}
            {...props}
          >
            {children}
            <span aria-hidden="true" className={styles.chevron}>
              <GoChevronDown />
            </span>
          </ToolbarButton>
        }
      />
    )
  }
)
ToolbarMenu.displayName = 'Toolbar.Menu'
