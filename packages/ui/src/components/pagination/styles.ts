import {
  type ControlSize,
  controlClass,
  controlContent,
  controlIconSizes,
  controlSquareContent,
  controlWeights,
} from '@/components/_core/sizes'
import type { FieldSize } from '@/components/_core/field-config'
import { cn } from '@/utils/tailwind'

export type PaginationSize = ControlSize
export type PaginationVariant = 'ghost' | 'outline' | 'light'
export type PaginationShape = 'rounded' | 'square' | 'circle' | 'underline'
export type PaginationColor =
  | 'primary'
  | 'secondary'
  | 'success'
  | 'info'
  | 'warning'
  | 'destructive'

export const PAGINATION_VARIANTS: PaginationVariant[] = [
  'ghost',
  'outline',
  'light',
]
export const PAGINATION_SHAPES: PaginationShape[] = [
  'rounded',
  'square',
  'circle',
  'underline',
]
export const PAGINATION_COLORS: PaginationColor[] = [
  'primary',
  'secondary',
  'success',
  'info',
  'warning',
  'destructive',
]

const onBold = '[--pagination-accent-foreground:var(--text-color-ds-inverse)]'

const onPrimary = cn(
  onBold,
  'dark:[--pagination-accent-foreground:var(--text-color-ds-default)]'
)

const colorVars: Record<PaginationColor, string> = {
  primary: cn(
    '[--pagination-accent:var(--background-color-ds-primary-bold)]',
    onPrimary
  ),
  secondary:
    '[--pagination-accent:var(--background-color-ds-neutral-bold)] [--pagination-accent-foreground:var(--text-color-ds-inverse)]',
  success: cn(
    '[--pagination-accent:var(--background-color-ds-success-bold)]',
    onBold
  ),
  info: cn(
    '[--pagination-accent:var(--background-color-ds-info-bold)]',
    onBold
  ),
  warning:
    '[--pagination-accent:var(--background-color-ds-warning-bold)] [--pagination-accent-foreground:var(--text-color-ds-warning-inverse)]',
  destructive: cn(
    '[--pagination-accent:var(--background-color-ds-destructive-bold)]',
    onBold
  ),
}

const shapes: Record<PaginationShape, string> = {
  rounded: 'rounded-md',
  square: 'rounded-none',
  circle: 'rounded-full',
  underline: 'rounded-none',
}

const variants: Record<PaginationVariant, { idle: string; hover: string }> = {
  ghost: {
    idle: 'bg-transparent',
    hover: 'hover:bg-ds-neutral-subtle-hovered',
  },
  outline: {
    idle: 'border border-ds-default bg-transparent',
    hover: 'hover:bg-ds-neutral-subtle-hovered',
  },
  light: {
    idle: 'bg-ds-neutral',
    hover: 'hover:bg-ds-neutral-hovered',
  },
}

export type PaginationLinkStyleOptions = {
  size: PaginationSize
  variant: PaginationVariant
  shape: PaginationShape
  active?: boolean
  disabled?: boolean
  page?: boolean
}

export const linkClass = ({
  size,
  variant,
  shape,
  active,
  disabled,
  page,
}: PaginationLinkStyleOptions) => {
  const underline = shape === 'underline'
  return cn(
    'inline-flex shrink-0 items-center justify-center whitespace-nowrap no-underline transition-colors outline-none select-none',
    'border border-transparent',
    'focus-visible:ring-2 focus-visible:ring-ds-brand/20',
    controlClass(size, 'text', 'py', page ? 'squarePx' : 'px'),
    controlWeights.action,
    underline ? 'bg-transparent' : !active && variants[variant].idle,
    !active && !disabled && 'text-ds-default',
    shapes[shape],
    !active &&
      !disabled &&
      (underline
        ? 'hover:shadow-[inset_0_-2px_0_var(--border-color-ds-bold)]'
        : variants[variant].hover),
    active &&
      (underline
        ? 'shadow-[inset_0_-2px_0_var(--pagination-accent)] text-(color:--pagination-accent)'
        : 'border-(color:--pagination-accent) bg-(color:--pagination-accent) text-(color:--pagination-accent-foreground)'),
    active ? 'cursor-default' : 'cursor-pointer',
    disabled && 'cursor-not-allowed',
    disabled && !active && 'text-ds-disabled',
    disabled && variant === 'outline' && !underline && 'border-ds-disabled',
    disabled &&
      active &&
      (underline
        ? 'shadow-[inset_0_-2px_0_var(--border-color-ds-disabled)] text-ds-subtlest'
        : 'border-ds-disabled bg-ds-disabled text-ds-subtlest')
  )
}

export const linkContentClass = (size: PaginationSize, page?: boolean) =>
  cn(
    'inline-flex items-center justify-center',
    controlClass(size, 'gap'),
    page ? controlSquareContent : controlContent
  )

export const fieldSizeFor: Record<PaginationSize, FieldSize> = {
  xs: 'sm',
  sm: 'sm',
  md: 'md',
  lg: 'lg',
  xl: 'lg',
}

export const styles = {
  root: (color: PaginationColor) => cn('flex', colorVars[color]),
  centered: 'mx-auto w-full justify-center',
  bar: 'flex flex-wrap items-center gap-space-sm',
  content: 'flex flex-row flex-wrap items-center gap-1',
  ellipsis: (size: PaginationSize, disabled?: boolean) =>
    cn(
      'flex items-center justify-center',
      disabled ? 'text-ds-disabled' : 'text-ds-subtle',
      controlClass(size, 'square')
    ),
  icon: controlIconSizes,
  text: (size: PaginationSize) =>
    cn(controlClass(size, 'text'), 'whitespace-nowrap text-ds-subtle'),
  strong: 'font-semibold text-ds-default',
  field: 'flex items-center gap-space-xs',
  fieldLabel: (size: PaginationSize) =>
    cn(controlClass(size, 'text'), 'whitespace-nowrap text-ds-subtle'),
  pageSizeSelect: 'w-24',
  pageSelect: 'w-24',
  jumpInput: 'w-20',
}

export default styles
