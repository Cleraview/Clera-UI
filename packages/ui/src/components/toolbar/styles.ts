import { cva } from 'class-variance-authority'
import { cn } from '@/utils/tailwind'

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-color-ds-focused)'

export const styles = {
  root: cva('z-10 inline-flex w-max text-ds-default', {
    variants: {
      variant: {
        floating:
          'border border-ds-default bg-ds-elevation-surface-raised shadow-ds-elevation-overlay',
        outline: 'border border-ds-default bg-ds-elevation-surface',
        plain: '',
      },
      radius: {
        none: 'rounded-none',
        md: 'rounded-lg',
        full: 'rounded-full',
      },
      size: {
        sm: 'gap-0.5 p-0.5',
        md: 'gap-1 p-1',
      },
      orientation: {
        horizontal: 'flex-row items-center',
        vertical: 'flex-col items-stretch',
      },
      placement: {
        inline: '',
        'top-start': 'absolute top-space-md left-space-md',
        'top-center': 'absolute top-space-md left-1/2 -translate-x-1/2',
        'top-end': 'absolute top-space-md right-space-md',
        'bottom-start': 'absolute bottom-space-md left-space-md',
        'bottom-center': 'absolute bottom-space-md left-1/2 -translate-x-1/2',
        'bottom-end': 'absolute right-space-md bottom-space-md',
        left: 'absolute top-1/2 left-space-md -translate-y-1/2',
        right: 'absolute top-1/2 right-space-md -translate-y-1/2',
      },
    },
    compoundVariants: [
      { variant: 'plain', className: 'p-0' },
      { radius: 'full', size: 'md', className: 'p-1.5' },
    ],
    defaultVariants: {
      variant: 'floating',
      radius: 'md',
      size: 'md',
      orientation: 'horizontal',
      placement: 'inline',
    },
  }),
  item: cva(
    [
      'inline-flex shrink-0 cursor-pointer items-center justify-center gap-space-xs whitespace-nowrap font-semibold text-ds-subtle',
      'transition-colors duration-(--duration-ds-fast) motion-reduce:transition-none',
      'hover:bg-ds-neutral-hovered hover:text-ds-default',
      'aria-pressed:bg-ds-selected aria-pressed:text-ds-selected aria-checked:bg-ds-selected aria-checked:text-ds-selected',
      'aria-expanded:bg-ds-neutral-hovered aria-expanded:text-ds-default',
      'disabled:cursor-not-allowed disabled:bg-transparent disabled:text-ds-disabled',
      '[&_svg]:size-4 [&_svg]:shrink-0',
      focusRing,
    ],
    {
      variants: {
        size: {
          sm: 'h-7 min-w-7 px-1.5 text-ds-label-sm',
          md: 'h-8 min-w-8 px-2 text-ds-label-md',
        },
        radius: {
          none: 'rounded-none',
          md: 'rounded-md',
          full: 'rounded-full',
        },
      },
      defaultVariants: { size: 'md', radius: 'md' },
    }
  ),
  separator: cva('shrink-0 bg-(--border-color-ds-default)', {
    variants: {
      orientation: {
        horizontal: 'mx-0.5 h-5 w-px self-center',
        vertical: 'my-0.5 h-px w-5 self-center',
      },
    },
    defaultVariants: { orientation: 'horizontal' },
  }),
  toggleGroup: cva('flex', {
    variants: {
      orientation: {
        horizontal: 'flex-row items-center gap-0.5',
        vertical: 'flex-col items-stretch gap-0.5',
      },
    },
    defaultVariants: { orientation: 'horizontal' },
  }),
  icon: 'inline-flex shrink-0',
  menuItem: 'gap-0.5',
  chevron: 'inline-flex shrink-0 [&_svg]:size-3',
  tooltip: 'flex items-center gap-space-sm',
  shortcut: cn(
    'rounded-sm border border-current px-1 font-sans text-ds-label-xs leading-4'
  ),
}
