import { cva } from 'class-variance-authority'

export const styles = {
  root: 'flex w-full flex-col gap-space-xs',
  circleRoot: 'inline-flex items-center gap-space-sm',
  circle: 'relative inline-flex shrink-0 items-center justify-center',
  circleSvg: 'absolute inset-0 size-full',
  circleValue: cva('relative font-medium tabular-nums text-ds-default', {
    variants: {
      size: {
        xs: 'text-label-xxs',
        sm: 'text-label-xxs',
        md: 'text-label-xs',
        lg: 'text-label-sm',
      },
    },
    defaultVariants: { size: 'md' },
  }),
  border: 'relative w-fit',
  borderContent: 'contents',
  borderSvg: 'absolute inset-0 size-full',
  header: 'flex items-center justify-between gap-space-sm text-label-sm',
  label: 'font-medium text-ds-default',
  value: 'tabular-nums text-ds-subtle',
  track: cva('relative w-full overflow-hidden rounded-full bg-ds-neutral', {
    variants: {
      size: {
        xs: 'h-1',
        sm: 'h-1.5',
        md: 'h-2',
        lg: 'h-3',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  }),
  indicator: cva('h-full rounded-full', {
    variants: {
      variant: {
        primary: 'bg-ds-primary-bold',
        success: 'bg-ds-success-bold',
        info: 'bg-ds-info-bold',
        warning: 'bg-ds-warning-bold',
        destructive: 'bg-ds-destructive-bold',
        neutral: 'bg-ds-neutral-bold',
      },
      indeterminate: {
        true: 'w-2/5 animate-[progress-indeterminate_1.4s_ease-in-out_infinite] motion-reduce:w-full motion-reduce:animate-none motion-reduce:opacity-60',
        false: 'w-full transition-transform duration-300 ease-out',
      },
    },
    defaultVariants: {
      variant: 'primary',
      indeterminate: false,
    },
  }),
}

export default styles
