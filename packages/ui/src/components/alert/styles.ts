import { cva } from 'class-variance-authority'
import {
  elementRadius,
  elementVariants,
} from '@/components/_core/element-config'
import { controlTextSizes } from '@/components/_core/sizes'
import { cn } from '@/utils/tailwind'

export const alertStyles = {
  root: cva(cn('relative flex items-center p-2.5', controlTextSizes.md), {
    variants: {
      variant: elementVariants,
      rounded: elementRadius,
      banner: {
        true: 'w-full flex items-center',
        false: '',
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
  icon: 'mr-2 flex h-[1lh] shrink-0 items-center self-start text-lg leading-5',
  content: 'flex-1 flex flex-col gap-0.5',
  title: 'font-semibold',
  description: cva('font-medium', {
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
  action: 'ml-space-sm',
  close: cva('ml-2 opacity-70 hover:opacity-100 transition cursor-pointer', {
    variants: {
      aligned: {
        start: 'self-start',
        center: '',
      },
    },
    defaultVariants: {
      aligned: 'center',
    },
  }),
}
