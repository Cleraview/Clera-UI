import { cva } from 'class-variance-authority'

export const styles = {
  icon: cva('size-4 shrink-0', {
    variants: {
      status: {
        idle: '',
        copied: 'text-ds-success',
        error: 'text-ds-destructive',
      },
    },
    defaultVariants: { status: 'idle' },
  }),
}
