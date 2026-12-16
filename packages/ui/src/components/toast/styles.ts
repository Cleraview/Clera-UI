import { cva } from 'class-variance-authority'
import {
  elementVariants,
  elementRadius,
} from '@/components/_core/element-config'
import { cn } from '@/utils/tailwind'

export const toastStyles = {
  root: cva(
    cn(
      'flex gap-2 p-2.5 min-w-[280px] max-w-sm rounded-md shadow-md bg-ds-surface elevation-md'
    ),
    {
      variants: {
        variant: elementVariants,
        rounded: elementRadius,
      },
      defaultVariants: {
        variant: 'primary',
        rounded: 'md',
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
    }
  ),
  icon: 'mt-[4px] shrink-0 text-label-lg',
  content: 'flex-1 flex flex-col',
  title: 'text-body-md',
  description: 'text-body-md mt-space font-light',
  action: 'mt-2 text-body-md',
  close: 'p-0! ml-2 opacity-70 hover:opacity-100 transition cursor-pointer',
}
