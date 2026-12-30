import { cva } from 'class-variance-authority'
import { cn } from '@/utils/tailwind'
import { compactSizes, controlSizes } from '@/components/_core/sizes'

export const styles = {
  root: cva(
    [
      'group relative inline-flex shrink-0 cursor-pointer items-center rounded-full bg-ds-control text-ds-default transition-colors duration-200',
      'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-color-ds-focused)',
      'disabled:cursor-not-allowed disabled:opacity-50',
      'data-[state=unchecked]:shadow-[inset_0_0_0_1px_var(--border-color-ds-input)]',
    ],
    {
      variants: {
        size: {
          sm: cn(
            compactSizes.xs.track,
            controlSizes.xs.text,
            'min-w-7 [--switch-edge:4px] [--switch-thumb:12px]'
          ),
          md: cn(
            compactSizes.sm.track,
            controlSizes.xs.text,
            'min-w-9 [--switch-edge:6px] [--switch-thumb:16px]'
          ),
          lg: cn(
            compactSizes.md.track,
            controlSizes.sm.text,
            'min-w-11 [--switch-edge:8px] [--switch-thumb:20px]'
          ),
        },
        variant: {
          primary:
            'data-[state=checked]:bg-ds-primary-bold data-[state=checked]:text-ds-inverse',
          secondary:
            'data-[state=checked]:bg-ds-neutral-bold data-[state=checked]:text-ds-inverse',
          success:
            'data-[state=checked]:bg-ds-success-bold data-[state=checked]:text-ds-inverse',
          info: 'data-[state=checked]:bg-ds-info-bold data-[state=checked]:text-ds-inverse',
          warning:
            'data-[state=checked]:bg-ds-warning-bold data-[state=checked]:text-ds-warning-inverse data-[state=checked]:shadow-[inset_0_0_0_1px_var(--border-color-ds-warning)]',
          destructive:
            'data-[state=checked]:bg-ds-destructive-bold data-[state=checked]:text-ds-inverse',
          light:
            'data-[state=checked]:bg-ds-neutral data-[state=checked]:text-ds-default data-[state=checked]:shadow-[inset_0_0_0_1px_var(--border-color-ds-input)]',
        },
      },
      defaultVariants: {
        size: 'md',
        variant: 'primary',
      },
    }
  ),
  field: 'inline-flex items-center gap-space-sm',
  label: 'select-none',
  labelSize: {
    sm: 'text-ds-label-sm',
    md: 'text-ds-label-md',
    lg: 'text-ds-label-lg',
  },
  labelEnabled: 'cursor-pointer text-ds-default',
  labelDisabled: 'cursor-not-allowed text-ds-disabled',
  labels: [
    'pointer-events-none grid select-none font-semibold leading-none',
    'ps-[calc(var(--switch-thumb)+6px)] pe-(--switch-edge)',
    'group-data-[state=checked]:ps-(--switch-edge) group-data-[state=checked]:pe-[calc(var(--switch-thumb)+6px)]',
    'transition-[padding] duration-200',
  ].join(' '),
  checkedLabel:
    'col-start-1 row-start-1 inline-flex items-center justify-center group-data-[state=unchecked]:invisible',
  uncheckedLabel:
    'col-start-1 row-start-1 inline-flex items-center justify-center group-data-[state=checked]:invisible',
  thumb: cva(
    [
      'pointer-events-none absolute start-0.5 size-(--switch-thumb) rounded-full bg-ds-input shadow dark:bg-ds-neutral-bold',
      'transition-[inset-inline-start,background-color] duration-200 ease-in-out',
      'data-[state=checked]:start-[calc(100%-var(--switch-thumb)-2px)]',
    ],
    {
      variants: {
        variant: {
          primary: '',
          secondary: 'dark:data-[state=checked]:bg-ds-input',
          success: '',
          info: '',
          warning: '',
          destructive: '',
          light: 'data-[state=checked]:bg-ds-neutral-bold',
        },
      },
      defaultVariants: {
        variant: 'primary',
      },
    }
  ),
}
