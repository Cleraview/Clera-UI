'use client'

import { forwardRef } from 'react'
import * as ToolbarPrimitive from '@radix-ui/react-toolbar'
import { cn } from '@/utils/tailwind'
import { useToolbar } from '@/contexts/toolbar/ToolbarContext'
import { styles } from '@/components/toolbar/styles'
import type { ToolbarSeparatorProps } from '@/components/toolbar/types'

export const ToolbarSeparator = forwardRef<
  HTMLDivElement,
  ToolbarSeparatorProps
>(({ className, ...props }, ref) => {
  const { orientation } = useToolbar('Toolbar.Separator')
  return (
    <ToolbarPrimitive.Separator
      ref={ref}
      className={cn(styles.separator({ orientation }), className)}
      {...props}
    />
  )
})
ToolbarSeparator.displayName = 'Toolbar.Separator'
