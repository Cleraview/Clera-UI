import { cva } from 'class-variance-authority'
import {
  elementRadius,
  elementVariants,
} from '@/components/_core/element-config'

const sizes = {
  xs: 'h-4 px-1.5 text-label-xs',
  sm: 'h-4.5 px-1.5 text-label-sm',
  md: 'h-5 px-2 text-label-sm',
  lg: 'h-6 px-2.5 text-label-md',
  xl: 'h-7 px-3 text-label-lg',
}

export const styles = {
  badge: cva(
    'inline-flex align-self items-center gap-space-xs font-bold rounded-full border',
    {
      variants: {
        variant: elementVariants,
        rounded: elementRadius,
        size: sizes,
      },
      defaultVariants: {
        variant: 'primary',
        size: 'xs',
        rounded: 'sm',
      },
      compoundVariants: [
        {
          variant: [
            'primary',
            'secondary',
            'success',
            'info',
            'warning',
            'destructive',
            'ghost',
            'light',
          ],
          className: 'border-transparent',
        },

        {
          variant: ['primary', 'success', 'info', 'destructive'],
          className: 'text-ds-inverse dark:text-ds-default',
        },
      ],
    }
  ),
  reverse: 'flex-row-reverse',
}

export default styles
