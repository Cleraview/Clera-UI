'use client'

import { forwardRef, useMemo } from 'react'
import * as ToolbarPrimitive from '@radix-ui/react-toolbar'
import { cn } from '@/utils/tailwind'
import { ToolbarContext } from '@/contexts/toolbar/ToolbarContext'
import { styles } from '@/components/toolbar/styles'
import {
  resolveOrientation,
  resolveTooltipSide,
} from '@/components/toolbar/_utils/toolbarLayout'
import { ToolbarButton } from '@/components/toolbar/ToolbarButton'
import { ToolbarMenu } from '@/components/toolbar/ToolbarMenu'
import { ToolbarLink } from '@/components/toolbar/ToolbarLink'
import { ToolbarSeparator } from '@/components/toolbar/ToolbarSeparator'
import { ToolbarToggle } from '@/components/toolbar/ToolbarToggle'
import { ToolbarToggleGroup } from '@/components/toolbar/ToolbarToggleGroup'
import { ToolbarToggleItem } from '@/components/toolbar/ToolbarToggleItem'
import type { ToolbarProps } from '@/components/toolbar/types'

const ToolbarRoot = forwardRef<HTMLDivElement, ToolbarProps>(
  (
    {
      radius = 'md',
      variant = 'floating',
      size = 'md',
      orientation,
      placement = 'inline',
      loop = true,
      className,
      ...props
    },
    ref
  ) => {
    const resolvedOrientation = resolveOrientation(placement, orientation)
    const context = useMemo(
      () => ({
        size,
        radius,
        orientation: resolvedOrientation,
        tooltipSide: resolveTooltipSide(placement, resolvedOrientation),
      }),
      [size, radius, resolvedOrientation, placement]
    )
    return (
      <ToolbarContext.Provider value={context}>
        <ToolbarPrimitive.Root
          ref={ref}
          orientation={resolvedOrientation}
          loop={loop}
          className={cn(
            styles.root({
              variant,
              radius,
              size,
              orientation: resolvedOrientation,
              placement,
            }),
            className
          )}
          {...props}
        />
      </ToolbarContext.Provider>
    )
  }
)
ToolbarRoot.displayName = 'Toolbar'

export const Toolbar = Object.assign(ToolbarRoot, {
  Button: ToolbarButton,
  Toggle: ToolbarToggle,
  ToggleGroup: ToolbarToggleGroup,
  ToggleItem: ToolbarToggleItem,
  Menu: ToolbarMenu,
  Link: ToolbarLink,
  Separator: ToolbarSeparator,
})
