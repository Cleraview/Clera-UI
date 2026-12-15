import { cva } from 'class-variance-authority'

export const tooltipVariants = cva(
  'z-50 rounded-md shadow-md animate-in fade-in-0 zoom-in-95',
  {
    variants: {
      size: {
        xs: 'px-space-sm py-space-xs text-body-sm',
        sm: 'px-space-sm py-space-xs text-body-md',
        md: 'px-space-md py-space-sm text-body-md',
      },
    },
    defaultVariants: {
      size: 'sm',
    },
  }
)

export const styles = {
  themeDark:
    'bg-ds-neutral-bold text-ds-inverse dark:border dark:border-ds-default dark:bg-ds-elevation-surface-raised dark:text-ds-default',
  themeLight: 'bg-ds-neutral text-ds-default',
  arrow: 'block -translate-y-px overflow-visible',
  arrowDark:
    'fill-(--background-color-ds-neutral-bold) dark:fill-(--background-color-ds-elevation-surface-raised)',
  arrowLight: 'fill-(--background-color-ds-neutral)',
  arrowStroke: 'fill-none stroke-none',
  arrowStrokeDark:
    'fill-none stroke-none dark:stroke-(--border-color-ds-default) [stroke-width:1]',
}

export default styles
