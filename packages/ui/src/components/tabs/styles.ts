import { cva } from 'class-variance-authority'
import { cn } from '@/utils/tailwind'

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-color-ds-focused)'

export const styles = {
  root: 'flex flex-col gap-space-md',
  list: cva('', {
    variants: {
      variant: {
        underline: 'flex items-end gap-space-lg border-b border-ds-default',
        segmented:
          'inline-flex items-center gap-0.5 rounded-lg bg-ds-neutral p-0.5',
      },
      fullWidth: {
        true: 'w-full',
        false: '',
      },
    },
    compoundVariants: [
      { variant: 'segmented', fullWidth: true, className: 'flex' },
    ],
    defaultVariants: { variant: 'underline', fullWidth: false },
  }),
  tab: cva(
    [
      'inline-flex shrink-0 cursor-pointer items-center justify-center gap-space-xs whitespace-nowrap font-semibold text-ds-subtle',
      'transition-colors duration-(--duration-ds-fast) motion-reduce:transition-none',
      'hover:text-ds-default data-selected:text-ds-default',
      'disabled:cursor-not-allowed disabled:text-ds-disabled',
      focusRing,
    ],
    {
      variants: {
        variant: {
          underline: cn(
            '-mb-px rounded-t-sm border-b-2 border-transparent',
            'hover:border-ds-bold data-selected:border-(--border-color-ds-selected)',
            'disabled:hover:border-transparent'
          ),
          segmented: cn(
            'rounded-md',
            'hover:bg-ds-neutral-hovered',
            'data-selected:bg-ds-elevation-surface-raised data-selected:shadow-[0_0_0_1px_var(--border-color-ds-bold)] data-selected:hover:bg-ds-elevation-surface-raised',
            'disabled:hover:bg-transparent'
          ),
        },
        size: {
          sm: '',
          md: '',
        },
        fullWidth: {
          true: 'flex-1',
          false: '',
        },
      },
      compoundVariants: [
        {
          variant: 'underline',
          size: 'sm',
          className: 'pb-space-xs text-ds-label-md',
        },
        {
          variant: 'underline',
          size: 'md',
          className: 'pb-space-sm text-ds-label-lg',
        },
        {
          variant: 'segmented',
          size: 'sm',
          className: 'h-7 px-space-sm text-ds-label-sm',
        },
        {
          variant: 'segmented',
          size: 'md',
          className: 'h-8 px-space-md text-ds-label-md',
        },
      ],
      defaultVariants: { variant: 'underline', size: 'md', fullWidth: false },
    }
  ),
  icon: 'inline-flex shrink-0 [&_svg]:size-4',
  panel: cn('rounded-sm', focusRing),
}
