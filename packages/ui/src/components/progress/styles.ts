import { cva } from 'class-variance-authority'
import { controlTextSizes } from '@/components/_core/sizes'

const progressText = {
  xs: controlTextSizes.xs,
  sm: controlTextSizes.sm,
  md: controlTextSizes.md,
  lg: controlTextSizes.lg,
}

export const TRACK_FILL =
  'bg-[color-mix(in_oklab,var(--text-color-ds-default)_15%,transparent)]'

export const styles = {
  root: 'flex w-full flex-col gap-space-xs',
  circleRoot: cva('inline-flex items-center gap-space-sm', {
    variants: { size: progressText },
    defaultVariants: { size: 'md' },
  }),
  circle: 'relative inline-flex shrink-0 items-center justify-center',
  circleSvg: 'absolute inset-0 size-full',
  circleValue: cva('relative font-medium tabular-nums text-ds-default', {
    variants: {
      size: {
        xs: 'text-ds-label-xs',
        sm: 'text-ds-label-xs',
        md: controlTextSizes.md,
        lg: controlTextSizes.lg,
      },
    },
    defaultVariants: { size: 'md' },
  }),
  border: 'relative w-fit',
  borderContent: 'contents',
  borderMeter: 'pointer-events-none absolute inset-0',
  borderSvg: 'absolute inset-0 size-full',
  header: cva('flex items-center justify-between gap-space-sm', {
    variants: { size: progressText },
    defaultVariants: { size: 'md' },
  }),
  label: 'font-medium text-ds-default',
  value: 'tabular-nums text-ds-subtle',
  track: cva(['relative w-full overflow-hidden rounded-full', TRACK_FILL], {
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
        true: 'w-2/5 animate-[ds-progress-indeterminate_1.4s_ease-in-out_infinite] motion-reduce:w-full motion-reduce:animate-none motion-reduce:opacity-60',
        false: 'w-full transition-transform duration-300 ease-out',
      },
    },
    defaultVariants: {
      variant: 'primary',
      indeterminate: false,
    },
  }),
}
