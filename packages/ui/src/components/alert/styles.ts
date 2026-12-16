import { cva } from 'class-variance-authority'
import {
  elementRadius,
  elementVariants,
} from '@/components/_core/element-config'
import { controlTextSizes } from '@/components/_core/sizes'
import { cn } from '@/utils/tailwind'

const selfAlign = {
  start: 'self-start',
  center: 'self-center',
  end: 'self-end',
}

export const alertStyles = {
  root: cva(cn('relative flex items-center gap-2 p-2.5', controlTextSizes.md), {
    variants: {
      variant: elementVariants,
      rounded: elementRadius,
      banner: {
        true: 'w-full',
        false: 'min-w-64',
      },
    },
    defaultVariants: {
      variant: 'primary',
      rounded: 'md',
      banner: false,
    },
    compoundVariants: [
      {
        variant: 'primary',
        className: 'text-ds-inverse dark:text-ds-default',
      },
      {
        variant: ['success', 'info', 'destructive'],
        className: 'text-ds-inverse',
      },
    ],
  }),
  icon: cva('flex h-[1lh] shrink-0 items-center text-lg leading-5', {
    variants: { align: selfAlign },
    defaultVariants: { align: 'center' },
  }),
  leading: cva('flex shrink-0 items-center', {
    variants: { align: selfAlign },
    defaultVariants: { align: 'center' },
  }),
  content: 'flex min-w-0 flex-1 flex-col gap-0.5',
  title: cva('font-semibold', {
    variants: {
      truncate: {
        true: 'truncate',
        false: 'wrap-break-word',
      },
    },
    defaultVariants: { truncate: true },
  }),
  description: cva('font-medium wrap-break-word', {
    variants: {
      variant: {
        primary: 'text-ds-inverse/80 dark:text-ds-default/80',
        secondary: 'text-ds-inverse/80',
        success: 'text-ds-inverse/80',
        info: 'text-ds-inverse/80',
        warning: 'text-ds-warning-inverse/80',
        destructive: 'text-ds-inverse/80',
        outlinePrimary: 'text-ds-subtle',
        outlineSecondary: 'text-ds-subtle',
        outlineSuccess: 'text-ds-subtle',
        outlineInfo: 'text-ds-subtle',
        outlineWarning: 'text-ds-subtle',
        outlineDestructive: 'text-ds-subtle',
        light: 'text-ds-subtle',
        outlineLight: 'text-ds-subtlest',
        ghost: 'text-ds-subtle',
      },
    },
    defaultVariants: {
      variant: 'primary',
    },
  }),
  action: cva('flex shrink-0 gap-2', {
    variants: {
      align: selfAlign,
      direction: {
        horizontal: 'flex-row items-center',
        vertical: 'flex-col items-stretch',
      },
    },
    defaultVariants: { align: 'center', direction: 'horizontal' },
  }),
  actionBottom: cva('mt-1.5 flex gap-2', {
    variants: {
      direction: {
        horizontal: 'flex-row flex-wrap items-center',
        vertical: 'flex-col items-start',
      },
    },
    defaultVariants: { direction: 'horizontal' },
  }),
  close: cva(
    'flex h-[1lh] shrink-0 cursor-pointer items-center opacity-70 transition hover:opacity-100',
    {
      variants: { align: selfAlign },
      defaultVariants: { align: 'center' },
    }
  ),
}
