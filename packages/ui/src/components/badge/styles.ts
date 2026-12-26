import { cva } from 'class-variance-authority'
import {
  elementRadius,
  elementVariants,
} from '@/components/_core/element-config'
import { cn } from '@/utils/tailwind'
import { type ControlSize, compactSizes } from '@/components/_core/sizes'

const badgeSize = (size: ControlSize) =>
  cn(compactSizes[size].text, compactSizes[size].track, compactSizes[size].px)

const sizes = {
  xs: badgeSize('xs'),
  sm: badgeSize('sm'),
  md: badgeSize('md'),
  lg: badgeSize('lg'),
  xl: badgeSize('xl'),
}

export const styles = {
  badge: cva(
    'inline-flex shrink-0 items-center self-center gap-space-xs whitespace-nowrap rounded-full border align-middle font-bold',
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
          className: 'text-ds-inverse',
        },
        {
          variant: ['success', 'info', 'destructive'],
          className: 'text-ds-inverse',
        },
      ],
    }
  ),
  reverse: 'flex-row-reverse',
  icon: 'inline-flex shrink-0 items-center',
}
