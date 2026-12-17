import { cva } from 'class-variance-authority'

export const POPOVER_SIDES = ['top', 'right', 'bottom', 'left'] as const
export const POPOVER_ALIGNS = ['start', 'center', 'end'] as const
export const POPOVER_PADDINGS = ['none', 'sm', 'md', 'lg'] as const
export const POPOVER_RADII = ['md', 'lg', 'full'] as const

export const popoverVariants = cva(
  'z-[10000] max-w-(--radix-popover-content-available-width) border border-ds-default bg-ds-elevation-surface text-body-md text-ds-default shadow-(--shadow-ds-elevation-overlay) outline-none origin-(--radix-popover-content-transform-origin) data-[state=open]:animate-ds-pop-in data-[state=closed]:animate-ds-scale-out motion-reduce:animate-none!',
  {
    variants: {
      padding: {
        none: '',
        sm: 'p-space-xs',
        md: 'p-space-sm',
        lg: 'p-space-md',
      },
      radius: {
        md: 'rounded-md',
        lg: 'rounded-xl',
        full: 'rounded-full',
      },
    },
    defaultVariants: {
      padding: 'md',
      radius: 'lg',
    },
  }
)

export const styles = {
  title: 'mb-space-sm block text-label-md font-semibold text-ds-default',
  arrow: 'block -translate-y-px overflow-visible',
  arrowFill: 'fill-(--background-color-ds-elevation-surface)',
  arrowStroke: 'fill-none stroke-(--border-color-ds-default) [stroke-width:1]',
}

export default styles
