import { cva } from 'class-variance-authority'

export const styles = {
  root: 'flex max-h-full w-full flex-col gap-space-sm',
  dropzone: cva(
    'flex w-full shrink-0 flex-col items-center justify-center gap-space-xs rounded-lg border-2 border-dashed text-center transition-colors',
    {
      variants: {
        size: {
          sm: 'p-space-md',
          md: 'p-space-xl',
          lg: 'p-space-2xl',
        },
        dragging: {
          true: 'border-ds-brand bg-ds-primary',
          false: 'border-ds-input bg-ds-elevation-surface',
        },
        disabled: {
          true: 'pointer-events-none opacity-50',
          false: 'cursor-pointer hover:bg-ds-elevation-surface-hovered',
        },
      },
      defaultVariants: {
        size: 'md',
        dragging: false,
        disabled: false,
      },
    }
  ),
  icon: 'mb-space-xs flex size-10 items-center justify-center rounded-full bg-ds-neutral text-xl text-ds-subtle',
  title: 'text-label-md font-medium text-ds-default',
  description: 'text-label-sm text-ds-subtle',
  browse:
    'font-medium text-ds-link underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-color-ds-focused) rounded-sm',
  input: 'sr-only',
  errors: 'flex shrink-0 flex-col gap-1 text-label-xs text-ds-destructive',
}

export default styles
