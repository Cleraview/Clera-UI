'use client'

import { forwardRef } from 'react'
import { ToolbarSeparator } from '@/components/toolbar'
import { useActionBar } from '@/contexts/action-bar/ActionBarContext'
import { cn } from '@/utils/tailwind'
import type { ActionBarSeparatorProps } from './types'
import { actionBarStyles } from './styles'

export const ActionBarSeparator = forwardRef<
  HTMLDivElement,
  ActionBarSeparatorProps
>(({ className, ...props }, ref) => {
  const { variant, classNames } = useActionBar('ActionBar.Separator')
  return (
    <ToolbarSeparator
      data-slot="separator"
      {...props}
      ref={ref}
      className={cn(
        actionBarStyles.separator({ variant }),
        classNames.separator,
        className
      )}
    />
  )
})

ActionBarSeparator.displayName = 'ActionBar.Separator'
