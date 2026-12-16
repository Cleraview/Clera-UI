import { cva } from 'class-variance-authority'
import { cn } from '@/utils/tailwind'
import { controlSizes } from '@/components/_core/sizes'

export const styles = {
  list: cva('flex min-w-0 flex-wrap items-center', {
    variants: {
      size: {
        sm: 'gap-space-xs text-label-sm',
        md: 'gap-space-xs text-label-md',
      },
    },
    defaultVariants: { size: 'md' },
  }),
  item: 'inline-flex min-w-0 items-center',
  link: 'inline-flex min-w-0 items-center gap-space-xs rounded-sm text-ds-subtle no-underline underline-offset-4 transition-colors hover:text-ds-default hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-color-ds-focused)',
  current:
    'inline-flex min-w-0 items-center gap-space-xs font-semibold text-ds-default',
  label: 'max-w-60 truncate',
  icon: cva('inline-flex shrink-0 [&>svg]:size-full', {
    variants: {
      size: {
        sm: 'size-3.5',
        md: 'size-4',
      },
    },
    defaultVariants: { size: 'md' },
  }),
  separator: 'inline-flex shrink-0 items-center text-ds-subtlest',
  collapse: cn(
    controlSizes.xs.square,
    'inline-flex cursor-pointer items-center justify-center rounded-sm text-ds-subtle transition-colors hover:bg-ds-neutral-subtle-hovered hover:text-ds-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-color-ds-focused)'
  ),
  menuLink: 'flex w-full items-center gap-space-xs no-underline text-inherit',
}

export default styles
