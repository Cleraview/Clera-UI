'use client'

import { forwardRef, type MouseEvent } from 'react'
import { ToolbarButton } from '@/components/toolbar'
import { useActionBar } from '@/contexts/action-bar/ActionBarContext'
import { cn } from '@/utils/tailwind'
import type { ActionBarButtonProps } from './types'
import { actionBarStyles } from './styles'

export const ActionBarButton = forwardRef<
  HTMLButtonElement,
  ActionBarButtonProps
>(
  (
    {
      label,
      icon,
      shortcut,
      tone = 'default',
      hideLabel = false,
      loading = false,
      className,
      onClick,
      ...props
    },
    ref
  ) => {
    const { variant, isBusy, classNames } = useActionBar('ActionBar.Button')
    const isBlocked = isBusy || loading
    const hasIcon = Boolean(icon) || loading
    const labelVisibility = hasIcon ? 'whenWide' : 'always'

    const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
      if (isBlocked) {
        event.preventDefault()
        return
      }
      onClick?.(event)
    }

    return (
      <ToolbarButton
        data-slot="action"
        {...props}
        ref={ref}
        label={hideLabel ? label : undefined}
        shortcut={shortcut}
        aria-disabled={isBlocked || undefined}
        aria-busy={loading || undefined}
        onClick={handleClick}
        className={cn(
          actionBarStyles.item({ variant, tone, isLoading: loading }),
          classNames.action,
          className
        )}
      >
        {hasIcon && (
          <span
            data-slot="icon"
            aria-hidden="true"
            className={cn(actionBarStyles.icon, classNames.icon)}
          >
            {loading ? <span className={actionBarStyles.spinner} /> : icon}
          </span>
        )}
        <span
          data-slot="label"
          className={cn(
            actionBarStyles.label({
              visibility: hideLabel && hasIcon ? 'never' : labelVisibility,
            }),
            classNames.label
          )}
        >
          {label}
        </span>
      </ToolbarButton>
    )
  }
)

ActionBarButton.displayName = 'ActionBar.Button'
