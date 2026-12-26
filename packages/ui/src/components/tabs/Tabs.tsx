'use client'

import { forwardRef, type ElementRef } from 'react'
import * as TabsPrimitive from '@radix-ui/react-tabs'
import { useControllableState } from '@/hooks/utilities/use-controllable-state'
import { cn } from '@/utils/tailwind'
import { TabsRootContext } from '@/contexts/tabs/TabsContext'
import { styles } from '@/components/tabs/styles'
import { TabsList } from '@/components/tabs/TabsList'
import { TabsPanel } from '@/components/tabs/TabsPanel'
import { TabsTab } from '@/components/tabs/TabsTab'
import type { TabsProps } from '@/components/tabs/types'

const TabsRoot = forwardRef<ElementRef<typeof TabsPrimitive.Root>, TabsProps>(
  (
    {
      value: valueProp,
      defaultValue = '',
      onValueChange,
      variant = 'underline',
      size = 'md',
      fullWidth = false,
      className,
      children,
      ...props
    },
    ref
  ) => {
    const [value, setValue] = useControllableState({
      value: valueProp,
      defaultValue,
      onChange: onValueChange,
    })
    return (
      <TabsRootContext.Provider value={{ value, variant, size, fullWidth }}>
        <TabsPrimitive.Root
          ref={ref}
          value={value}
          onValueChange={setValue}
          orientation="horizontal"
          className={cn(styles.root, className)}
          {...props}
        >
          {children}
        </TabsPrimitive.Root>
      </TabsRootContext.Provider>
    )
  }
)
TabsRoot.displayName = 'Tabs'

export const Tabs = Object.assign(TabsRoot, {
  List: TabsList,
  Tab: TabsTab,
  Panel: TabsPanel,
})
