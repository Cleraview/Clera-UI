'use client'

import { forwardRef } from 'react'
import * as ToolbarPrimitive from '@radix-ui/react-toolbar'
import { cn } from '@/utils/tailwind'
import { useToolbar } from '@/contexts/toolbar/ToolbarContext'
import { styles } from '@/components/toolbar/styles'
import { ToolbarItemContent } from '@/components/toolbar/ToolbarItemContent'
import { ToolbarTooltip } from '@/components/toolbar/ToolbarTooltip'
import type { ToolbarToggleItemProps } from '@/components/toolbar/types'

export const ToolbarToggleItem = forwardRef<
  HTMLButtonElement,
  ToolbarToggleItemProps
>(({ icon, label, shortcut, children, className, ...props }, ref) => {
  const { size, radius } = useToolbar('Toolbar.ToggleItem')
  return (
    <ToolbarTooltip label={label} shortcut={shortcut}>
      <ToolbarPrimitive.ToggleItem
        ref={ref}
        aria-label={children ? undefined : label}
        aria-keyshortcuts={shortcut}
        className={cn(styles.item({ size, radius }), className)}
        {...props}
      >
        <ToolbarItemContent icon={icon}>{children}</ToolbarItemContent>
      </ToolbarPrimitive.ToggleItem>
    </ToolbarTooltip>
  )
})
ToolbarToggleItem.displayName = 'Toolbar.ToggleItem'
