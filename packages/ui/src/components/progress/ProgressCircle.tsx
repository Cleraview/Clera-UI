'use client'

import { forwardRef, useId } from 'react'
import * as ProgressPrimitive from '@radix-ui/react-progress'
import { cn } from '@/utils/tailwind/tailwind'
import { CircleTrace } from './traces'
import { defaultFormat, resolveProgress } from './shared'
import type { ProgressSize, ProgressVariant } from './Progress'
import { styles } from './styles'

export interface ProgressCircleProps extends Omit<
  React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root>,
  'value' | 'max' | 'children'
> {
  value?: number | null
  max?: number
  variant?: ProgressVariant
  size?: ProgressSize
  thickness?: number
  label?: React.ReactNode
  showValue?: boolean
  formatValue?: (value: number, max: number) => string
  children?: React.ReactNode
}

const SIZE_PX: Record<ProgressSize, number> = {
  xs: 24,
  sm: 32,
  md: 48,
  lg: 64,
}

const THICKNESS_PX: Record<ProgressSize, number> = {
  xs: 3,
  sm: 3,
  md: 4,
  lg: 6,
}

export const ProgressCircle = forwardRef<
  React.ElementRef<typeof ProgressPrimitive.Root>,
  ProgressCircleProps
>(
  (
    {
      value = null,
      max = 100,
      variant = 'primary',
      size = 'md',
      thickness,
      label,
      showValue = false,
      formatValue = defaultFormat,
      children,
      className,
      ...props
    },
    ref
  ) => {
    const labelId = useId()
    const { safeMax, indeterminate, current, percent } = resolveProgress(
      value,
      max
    )
    const px = SIZE_PX[size]
    const stroke = thickness ?? THICKNESS_PX[size]
    const center =
      children ??
      (showValue && !indeterminate && size !== 'xs'
        ? formatValue(current, safeMax)
        : null)

    return (
      <div
        className={cn(styles.circleRoot({ size }), className)}
        data-testid="progress-circle"
      >
        <ProgressPrimitive.Root
          ref={ref}
          value={indeterminate ? null : current}
          max={safeMax}
          aria-labelledby={label ? labelId : undefined}
          getValueLabel={formatValue}
          className={styles.circle}
          style={{ width: px, height: px }}
          {...props}
        >
          <CircleTrace
            percent={indeterminate ? null : percent}
            thickness={stroke}
            variant={variant}
            size={px}
            className={styles.circleSvg}
            testId="progress-circle-trace"
          />
          {center !== null && (
            <span className={styles.circleValue({ size })}>{center}</span>
          )}
        </ProgressPrimitive.Root>
        {label && (
          <span id={labelId} className={styles.label}>
            {label}
          </span>
        )}
      </div>
    )
  }
)

ProgressCircle.displayName = 'ProgressCircle'
