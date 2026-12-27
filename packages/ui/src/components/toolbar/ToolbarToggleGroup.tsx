'use client'

import { forwardRef } from 'react'
import * as ToolbarPrimitive from '@radix-ui/react-toolbar'
import { cn } from '@/utils/tailwind'
import { useToolbar } from '@/contexts/toolbar/ToolbarContext'
import { styles } from '@/components/toolbar/styles'
import type { ToolbarToggleGroupProps } from '@/components/toolbar/types'

export const ToolbarToggleGroup = forwardRef<
  HTMLDivElement,
  ToolbarToggleGroupProps
>(({ className, ...props }, ref) => {
  const { orientation } = useToolbar('Toolbar.ToggleGroup')
  return (
    <ToolbarPrimitive.ToggleGroup
      ref={ref}
      className={cn(styles.toggleGroup({ orientation }), className)}
      {...props}
    />
  )
})
ToolbarToggleGroup.displayName = 'Toolbar.ToggleGroup'
