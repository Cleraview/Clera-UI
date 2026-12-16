import { cva } from 'class-variance-authority'
import {
  elementRadius,
  elementVariants,
} from '@/components/_core/element-config'
import { cn } from '@/utils/tailwind'
import { type ControlSize, compactSizes } from '@/components/_core/sizes'

const badgeSize = (size: ControlSize) =>
  cn(compactSizes[size].text, compactSizes[size].py, compactSizes[size].px)

const sizes = {
  xs: badgeSize('xs'),
  sm: badgeSize('sm'),
  md: badgeSize('md'),
  lg: badgeSize('lg'),
  xl: badgeSize('xl'),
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
          variant: 'primary',
          className: 'text-ds-inverse dark:text-ds-default',
        },
        {
          variant: ['success', 'info', 'destructive'],
          className: 'text-ds-inverse',
        },
      ],
    }
  ),
  reverse: 'flex-row-reverse',
}

export default styles
