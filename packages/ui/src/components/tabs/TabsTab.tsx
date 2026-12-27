'use client'

import { forwardRef } from 'react'
import * as RadioGroupPrimitive from '@radix-ui/react-radio-group'
import * as TabsPrimitive from '@radix-ui/react-tabs'
import { cn } from '@/utils/tailwind'
import { useTabsList } from '@/contexts/tabs/TabsContext'
import { styles } from '@/components/tabs/styles'
import type { TabsTabProps } from '@/components/tabs/types'

export const TabsTab = forwardRef<HTMLButtonElement, TabsTabProps>(
  ({ value, icon, className, children, ...props }, ref) => {
    const { mode, selected, variant, size, fullWidth } = useTabsList('Tabs.Tab')
    const itemProps = {
      ref,
      value,
      'data-selected': selected === value ? '' : undefined,
      className: cn(styles.tab({ variant, size, fullWidth }), className),
      ...props,
    }
    const content = (
      <>
        {icon && (
          <span aria-hidden="true" className={styles.icon}>
            {icon}
          </span>
        )}
        {children}
      </>
    )
    if (mode === 'panels') {
      return (
        <TabsPrimitive.Trigger {...itemProps}>{content}</TabsPrimitive.Trigger>
      )
    }
    return (
      <RadioGroupPrimitive.Item {...itemProps}>
        {content}
      </RadioGroupPrimitive.Item>
    )
  }
)
TabsTab.displayName = 'Tabs.Tab'
