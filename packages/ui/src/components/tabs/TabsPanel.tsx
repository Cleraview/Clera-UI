'use client'

import { forwardRef, type ElementRef } from 'react'
import * as TabsPrimitive from '@radix-ui/react-tabs'
import { cn } from '@/utils/tailwind'
import { styles } from '@/components/tabs/styles'
import type { TabsPanelProps } from '@/components/tabs/types'

export const TabsPanel = forwardRef<
  ElementRef<typeof TabsPrimitive.Content>,
  TabsPanelProps
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    className={cn(styles.panel, className)}
    {...props}
  />
))
TabsPanel.displayName = 'Tabs.Panel'
