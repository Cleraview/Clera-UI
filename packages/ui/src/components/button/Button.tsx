'use client'

import {
  type ElementType,
  type ReactNode,
  type Ref,
  ButtonHTMLAttributes,
  forwardRef,
  useMemo,
} from 'react'
import { type VariantProps } from 'class-variance-authority'
import Link from 'next/link'
import { Slot, Slottable } from '@radix-ui/react-slot'
import { cn } from '@/utils/tailwind/tailwind'
import { type ElementSize } from '@/components/_core/element-config'
import {
  type ButtonIconTone,
  buttonContentSizes,
  buttonIconOnlySizes,
  styles,
} from './styles'

export type ButtonLinkComponent = ElementType<{
  href: string
  className?: string
  children?: ReactNode
}>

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
  href?: string
  linkAs?: ButtonLinkComponent
  target?: string
  rel?: string
  iconTone?: ButtonIconTone
  iconClassName?: string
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
      href,
      linkAs = Link,
      iconTone,
      iconClassName,
      hoverFill,
      ...props
    },
    ref
  ) => {
    const isLink = !asChild && href !== undefined
    const isDisabled = Boolean(disabled || loading)
    const Comp: ElementType = asChild
      ? Slot
      : isLink
        ? isDisabled
          ? 'a'
          : linkAs
        : 'button'
    const elementProps = isLink
      ? {
          href: isDisabled ? undefined : href,
          'aria-disabled': isDisabled || undefined,
          role: isDisabled ? 'link' : undefined,
        }
      : { disabled: isDisabled }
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
        {...elementProps}
        ref={ref as Ref<HTMLButtonElement>}
        data-testid="btn"
        className={cn(
          styles.button({
            variant,
            size,
            fullWidth,
            rounded,
            disabled,
            hoverFill,
          }),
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
                <span
                  aria-hidden
                  className={cn(
                    styles.iconSpan,
                    styles.icon({
                      tone: iconTone,
                      hoverFill: isDisabled ? null : hoverFill,
                    }),
                    iconClassName
                  )}
                >
                  {icon}
                </span>
              )}
              {!iconOnly && (
                <span
                  className={
                    hoverFill && !isDisabled ? styles.hoverFillLabel : undefined
                  }
                >
                  {children}
                </span>
              )}
            </div>
          )}
        </Slottable>
      </Comp>
    )
  }
)

Button.displayName = 'Button'
