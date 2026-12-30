import { cva } from 'class-variance-authority'

export const styles = {
  root: cva('flex max-h-full w-full gap-space-sm', {
    variants: {
      sideBySide: {
        true: 'flex-row flex-wrap items-start',
        false: 'flex-col',
      },
    },
    defaultVariants: { sideBySide: false },
  }),
  main: cva('flex min-w-0 flex-col gap-space-sm', {
    variants: {
      sideBySide: {
        true: 'min-w-60 flex-1',
        false: 'w-full',
      },
    },
    defaultVariants: { sideBySide: false },
  }),
  files: cva('', {
    variants: {
      sideBySide: {
        true: 'min-w-60 flex-1',
        false: '',
      },
    },
    defaultVariants: { sideBySide: false },
  }),
  sources: 'flex flex-wrap items-center gap-space-xs',
  sourcesLabel: 'text-ds-label-sm text-ds-subtle',
  sourceList: 'flex flex-wrap gap-space-xs',
  dropzone: cva(
    [
      'flex w-full shrink-0 cursor-pointer flex-col items-center justify-center gap-space-xs rounded-lg border-2 text-center transition-colors',
      'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-color-ds-focused)',
      'data-dragging:border-ds-brand data-dragging:bg-ds-primary',
      'data-disabled:pointer-events-none data-disabled:cursor-default data-disabled:opacity-50',
    ],
    {
      variants: {
        size: {
          sm: 'p-space-md',
          md: 'p-space-xl',
          lg: 'p-space-2xl',
        },
        variant: {
          dashed:
            'border-dashed border-ds-input bg-ds-elevation-surface hover:bg-ds-elevation-surface-hovered',
          solid:
            'border-solid border-ds-input bg-ds-elevation-surface hover:bg-ds-elevation-surface-hovered',
          ghost:
            'border-solid border-transparent bg-ds-elevation-surface-sunken hover:bg-ds-neutral',
        },
      },
      defaultVariants: {
        size: 'md',
        variant: 'dashed',
      },
    }
  ),
  icon: 'mb-space-xs flex size-10 items-center justify-center rounded-full bg-ds-neutral text-ds-label-2xl text-ds-subtle',
  title: cva('font-medium text-ds-default', {
    variants: {
      size: {
        sm: 'text-ds-label-sm',
        md: 'text-ds-label-md',
        lg: 'text-ds-label-lg',
      },
    },
    defaultVariants: { size: 'md' },
  }),
  description: cva('text-ds-subtle', {
    variants: {
      size: {
        sm: 'text-ds-label-sm',
        md: 'text-ds-label-sm',
        lg: 'text-ds-label-md',
      },
    },
    defaultVariants: { size: 'md' },
  }),
  browse: 'font-medium text-ds-link underline-offset-4 hover:underline',
  errors: 'flex shrink-0 flex-col gap-1 text-ds-label-sm text-ds-destructive',
}
