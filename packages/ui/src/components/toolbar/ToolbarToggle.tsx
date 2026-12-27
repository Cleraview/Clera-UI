'use client'

import { forwardRef } from 'react'
import * as ToolbarPrimitive from '@radix-ui/react-toolbar'
import { cn } from '@/utils/tailwind'
import { useControllableState } from '@/hooks/utilities/use-controllable-state'
import { useToolbar } from '@/contexts/toolbar/ToolbarContext'
import { styles } from '@/components/toolbar/styles'
import { ToolbarItemContent } from '@/components/toolbar/ToolbarItemContent'
import { ToolbarTooltip } from '@/components/toolbar/ToolbarTooltip'
import type { ToolbarToggleProps } from '@/components/toolbar/types'

export const ToolbarToggle = forwardRef<HTMLButtonElement, ToolbarToggleProps>(
  (
    {
      icon,
      label,
      shortcut,
      children,
      className,
      pressed,
      defaultPressed = false,
      onPressedChange,
      onClick,
      ...props
    },
    ref
  ) => {
    const { size, radius } = useToolbar('Toolbar.Toggle')
    const [isPressed, setIsPressed] = useControllableState({
      value: pressed,
      defaultValue: defaultPressed,
      onChange: onPressedChange,
    })
    return (
      <ToolbarTooltip label={label} shortcut={shortcut}>
        <ToolbarPrimitive.Button
          ref={ref}
          type="button"
          aria-pressed={isPressed}
          data-state={isPressed ? 'on' : 'off'}
          aria-label={children ? undefined : label}
          aria-keyshortcuts={shortcut}
          className={cn(styles.item({ size, radius }), className)}
          onClick={event => {
            onClick?.(event)
            if (!event.defaultPrevented) setIsPressed(previous => !previous)
          }}
          {...props}
        >
          <ToolbarItemContent icon={icon}>{children}</ToolbarItemContent>
        </ToolbarPrimitive.Button>
      </ToolbarTooltip>
    )
  }
)
ToolbarToggle.displayName = 'Toolbar.Toggle'
