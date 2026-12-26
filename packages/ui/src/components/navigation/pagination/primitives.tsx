'use client'

import {
  forwardRef,
  type ComponentProps,
  type ComponentPropsWithoutRef,
  type CSSProperties,
  type MouseEvent,
  type ReactNode,
} from 'react'
import { FaEllipsis } from 'react-icons/fa6'
import { cn } from '@/utils/tailwind'
import { usePaginationState } from './PaginationProvider'
import {
  linkClass,
  linkContentClass,
  styles,
  type PaginationColor,
  type PaginationShape,
  type PaginationSize,
  type PaginationVariant,
} from './styles'

export interface PaginationAccentProps {
  color?: PaginationColor
  accentColor?: string
  accentForegroundColor?: string
}

export type PaginationRootProps = Omit<ComponentProps<'nav'>, 'color'> &
  PaginationAccentProps

const accentStyle = (
  accentColor?: string,
  accentForegroundColor?: string,
  style?: CSSProperties
) =>
  ({
    ...(accentColor && { '--pagination-accent': accentColor }),
    ...(accentForegroundColor && {
      '--pagination-accent-foreground': accentForegroundColor,
    }),
    ...style,
  }) as CSSProperties

export const PaginationRoot = forwardRef<HTMLElement, PaginationRootProps>(
  (
    {
      className,
      color = 'primary',
      accentColor,
      accentForegroundColor,
      style,
      ...props
    },
    ref
  ) => (
    <nav
      ref={ref}
      aria-label="Pagination"
      className={cn(styles.root(color), className)}
      style={accentStyle(accentColor, accentForegroundColor, style)}
      {...props}
    />
  )
)
PaginationRoot.displayName = 'PaginationRoot'

export const PaginationContent = forwardRef<
  HTMLUListElement,
  ComponentProps<'ul'>
>(({ className, ...props }, ref) => (
  <ul ref={ref} className={cn(styles.content, className)} {...props} />
))
PaginationContent.displayName = 'PaginationContent'

export const PaginationItem = forwardRef<HTMLLIElement, ComponentProps<'li'>>(
  ({ className, ...props }, ref) => (
    <li ref={ref} className={cn('flex', className)} {...props} />
  )
)
PaginationItem.displayName = 'PaginationItem'

export type PaginationLinkProps = {
  isActive?: boolean
  size?: PaginationSize
  variant?: PaginationVariant
  shape?: PaginationShape
  page?: boolean
} & ComponentPropsWithoutRef<'a'>

export const PaginationLink = forwardRef<
  HTMLAnchorElement,
  PaginationLinkProps
>(
  (
    {
      className,
      isActive,
      size = 'md',
      variant = 'ghost',
      shape = 'rounded',
      page = true,
      onClick,
      children,
      ...props
    },
    ref
  ) => {
    const disabled =
      props['aria-disabled'] === true || props['aria-disabled'] === 'true'

    const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
      if (disabled) {
        event.preventDefault()
        return
      }
      onClick?.(event)
    }

    return (
      <a
        ref={ref}
        aria-current={isActive ? 'page' : undefined}
        onClick={handleClick}
        className={cn(
          linkClass({ size, variant, shape, active: isActive, disabled, page }),
          className
        )}
        {...props}
      >
        <span className={linkContentClass(size, page)}>{children}</span>
      </a>
    )
  }
)
PaginationLink.displayName = 'PaginationLink'

export type PaginationEllipsisProps = ComponentProps<'span'> & {
  size?: PaginationSize
  disabled?: boolean
}

export const PaginationEllipsis = forwardRef<
  HTMLSpanElement,
  PaginationEllipsisProps
>(({ className, size = 'md', disabled, ...props }, ref) => (
  <span
    ref={ref}
    aria-hidden
    className={cn(styles.ellipsis(size, disabled), className)}
    {...props}
  >
    <FaEllipsis className={styles.icon[size]} />
  </span>
))
PaginationEllipsis.displayName = 'PaginationEllipsis'

export type PaginationLook = {
  size: PaginationSize
  variant: PaginationVariant
  shape: PaginationShape
}

type PageControlProps = {
  target: number
  look: PaginationLook
  active?: boolean
  disabled?: boolean
  page?: boolean
  label?: string
  className?: string
  children: ReactNode
}

export const PageControl = ({
  target,
  look,
  active,
  disabled,
  page = true,
  label,
  className,
  children,
}: PageControlProps) => {
  const { setPage, getPageHref } = usePaginationState('PaginationPages')
  const content = (
    <span className={linkContentClass(look.size, page)}>{children}</span>
  )
  const shared = {
    className: cn(linkClass({ ...look, active, disabled, page }), className),
    'aria-label': label,
    'aria-current': active ? ('page' as const) : undefined,
  }

  if (getPageHref) {
    return (
      <a
        {...shared}
        href={disabled ? undefined : getPageHref(target)}
        aria-disabled={disabled || undefined}
        onClick={event => {
          if (disabled) {
            event.preventDefault()
            return
          }
          setPage(target)
        }}
      >
        {content}
      </a>
    )
  }

  return (
    <button
      {...shared}
      type="button"
      disabled={disabled}
      onClick={() => setPage(target)}
    >
      {content}
    </button>
  )
}
