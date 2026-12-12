'use client'

import { type ReactNode } from 'react'
import * as RadixTooltip from '@radix-ui/react-tooltip'
import { cn } from '@/utils/tailwind'
import { VariantProps } from 'class-variance-authority'
import { tooltipVariants, styles } from './styles'

export interface TooltipProps
  extends
    VariantProps<typeof tooltipVariants>,
    Omit<React.HTMLAttributes<HTMLElement>, 'content' | 'children'> {
  children: ReactNode
  content: ReactNode
  side?: RadixTooltip.TooltipContentProps['side']
  sideOffset?: number
  className?: string
  theme?: 'light' | 'dark'
  delayDuration?: number
  open?: boolean
  onOpenChange?: (open: boolean) => void
  ref?: React.Ref<HTMLElement>
}

export const Tooltip = ({
  children,
  content,
  side = 'top',
  sideOffset = 5,
  className,
  theme = 'dark',
  delayDuration = 30,
  open,
  size,
  onOpenChange,
  ref,
  ...triggerProps
}: TooltipProps) => {
  const dark = theme === 'dark'
  return (
    <RadixTooltip.Provider delayDuration={delayDuration}>
      <RadixTooltip.Root open={open} onOpenChange={onOpenChange}>
        <RadixTooltip.Trigger
          asChild
          {...triggerProps}
          ref={ref as React.Ref<HTMLButtonElement>}
        >
          {children}
        </RadixTooltip.Trigger>
        <RadixTooltip.Portal>
          <RadixTooltip.Content
            side={side}
            sideOffset={sideOffset}
            className={cn(
              tooltipVariants({ size }),
              dark ? styles.themeDark : styles.themeLight,
              className
            )}
          >
            {content}
            <RadixTooltip.Arrow asChild width={10} height={5}>
              <svg viewBox="0 0 10 5" className={styles.arrow}>
                <path
                  d="M0 0L5 5L10 0Z"
                  className={dark ? styles.arrowDark : styles.arrowLight}
                />
                <path
                  d="M0 0L5 5L10 0"
                  className={dark ? styles.arrowStrokeDark : styles.arrowStroke}
                />
              </svg>
            </RadixTooltip.Arrow>
          </RadixTooltip.Content>
        </RadixTooltip.Portal>
      </RadixTooltip.Root>
    </RadixTooltip.Provider>
  )
}

Tooltip.displayName = 'Tooltip'
