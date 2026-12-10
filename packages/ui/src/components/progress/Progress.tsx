'use client'

import { forwardRef, useId } from 'react'
import * as ProgressPrimitive from '@radix-ui/react-progress'
import { type VariantProps } from 'class-variance-authority'
import { cn } from '@/utils/tailwind/tailwind'
import { styles } from './styles'

export type ProgressVariant = NonNullable<
  VariantProps<typeof styles.indicator>['variant']
>
export type ProgressSize = NonNullable<
  VariantProps<typeof styles.track>['size']
>

export interface ProgressProps extends Omit<
  React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root>,
  'value' | 'max' | 'children'
> {
  value?: number | null
  max?: number
  variant?: ProgressVariant
  size?: ProgressSize
  label?: React.ReactNode
  showValue?: boolean
  formatValue?: (value: number, max: number) => string
}

const clamp = (value: number, max: number) => Math.min(Math.max(value, 0), max)

const defaultFormat = (value: number, max: number) =>
  `${Math.round((value / max) * 100)}%`

export const Progress = forwardRef<
  React.ElementRef<typeof ProgressPrimitive.Root>,
  ProgressProps
>(
  (
    {
      value = null,
      max = 100,
      variant = 'primary',
      size = 'md',
      label,
      showValue = false,
      formatValue = defaultFormat,
      className,
      ...props
    },
    ref
  ) => {
    const labelId = useId()
    const safeMax = max > 0 ? max : 100
    const indeterminate = value === null || Number.isNaN(value)
    const current = indeterminate ? 0 : clamp(value, safeMax)
    const percent = (current / safeMax) * 100
    const hasHeader = Boolean(label) || (showValue && !indeterminate)

    return (
      <div className={cn(styles.root, className)} data-testid="progress">
        {hasHeader && (
          <div className={styles.header}>
            {label && (
              <span id={labelId} className={styles.label}>
                {label}
              </span>
            )}
            {showValue && !indeterminate && (
              <span className={cn(styles.value, !label && 'ml-auto')}>
                {formatValue(current, safeMax)}
              </span>
            )}
          </div>
        )}
        <ProgressPrimitive.Root
          ref={ref}
          value={indeterminate ? null : current}
          max={safeMax}
          aria-labelledby={label ? labelId : undefined}
          className={styles.track({ size })}
          {...props}
        >
          <ProgressPrimitive.Indicator
            data-testid="progress-indicator"
            className={styles.indicator({ variant, indeterminate })}
            style={
              indeterminate
                ? undefined
                : { transform: `translateX(-${100 - percent}%)` }
            }
          />
        </ProgressPrimitive.Root>
      </div>
    )
  }
)

Progress.displayName = 'Progress'
