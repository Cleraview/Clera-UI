import { cva } from 'class-variance-authority'
import {
  elementVariants,
  elementRadius,
} from '@/components/_core/element-config'
import { cn } from '@/utils/tailwind'

export const toastStyles = {
  root: cva(
    cn(
      'flex gap-2 p-2.5 min-w-[280px] max-w-sm rounded-md shadow-ds-elevation-overlay'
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
          className: 'text-ds-inverse',
        },
        {
          variant: ['success', 'info', 'destructive'],
          className: 'text-ds-inverse',
        },
      ],
    }
  ),
  icon: 'mt-[4px] shrink-0 text-ds-label-lg',
  content: 'flex-1 flex flex-col',
  title: 'text-ds-body-md',
  description: 'text-ds-body-md mt-space font-light',
  action: 'mt-2 text-ds-body-md',
  actionList: 'flex gap-space-xs',
  actionListStacked: 'flex-col',
  close: 'p-0! ml-2 opacity-70 hover:opacity-100 transition cursor-pointer',
  closeButton:
    'ml-2 inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-md text-current transition-colors hover:bg-current/10 active:bg-current/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current motion-reduce:transition-none [&_svg]:size-4',
  sideAction: 'flex items-center text-ds-body-md border-ds-default/20',
  sideActionLeft: 'border-r pr-space-sm',
  sideActionRight: 'border-l pl-space-sm',
  actionRow: 'flex flex-wrap items-center gap-space-xs',
}
