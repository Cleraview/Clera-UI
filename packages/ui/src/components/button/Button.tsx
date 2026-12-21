'use client'

import {
  type ReactNode,
  ButtonHTMLAttributes,
  forwardRef,
  useMemo,
} from 'react'
import { type VariantProps } from 'class-variance-authority'
import { Slot, Slottable } from '@radix-ui/react-slot'
import { cn } from '@/utils/tailwind/tailwind'
import { type ElementSize } from '@/components/_core/element-config'
import { buttonContentSizes, buttonIconOnlySizes, styles } from './styles'

export interface ButtonProps
  extends
    ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof styles.button> {
  icon?: ReactNode
  iconPosition?: 'left' | 'right'
  size?: ElementSize
  innerClassName?: string
  disabled?: boolean
  loading?: boolean
  asChild?: boolean
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      innerClassName,
      children,
      icon,
      iconPosition = 'left',
      variant,
      size = 'md',
      fullWidth,
      rounded,
      loading = false,
      asChild = false,
      disabled,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : 'button'
    const iconOnly =
      !asChild &&
      Boolean(icon) &&
      (children === undefined || children === null || children === false)

    const childContentStyles = useMemo(
      () => buttonContentSizes[size as ElementSize],
      [size]
    )

    return (
      <Comp
        {...props}
        ref={ref}
        data-testid="btn"
        disabled={disabled || loading}
        className={cn(
          styles.button({ variant, size, fullWidth, rounded, disabled }),
          iconOnly && buttonIconOnlySizes[size as ElementSize],
          asChild && childContentStyles,
          className
        )}
      >
        {loading && (
          <div
            className={cn(
              styles.loadingWrapper,
              childContentStyles,
              innerClassName
            )}
          >
            <div
              className={styles.loadingSpinner}
              data-testid="btn-loading-spinner"
              aria-hidden
            />
          </div>
        )}

        <Slottable>
          {asChild ? (
            children
          ) : (
            <div
              className={cn(
                styles.contentWrapper,
                loading && styles.contentHidden,
                iconPosition === 'right' && styles.contentReverse,
                childContentStyles,
                iconOnly && styles.iconOnlyContent,
                innerClassName
              )}
            >
              {!loading && icon && (
                <span aria-hidden className={styles.iconSpan}>
                  {icon}
                </span>
              )}
              {!iconOnly && <span>{children}</span>}
            </div>
          )}
        </Slottable>
      </Comp>
    )
  }
)

Button.displayName = 'Button'
