import { cva } from 'class-variance-authority'

export const tooltipVariants = cva(
  'z-[10000] rounded-md shadow-md animate-in fade-in-0 zoom-in-95 motion-reduce:animate-none',
  {
    variants: {
      size: {
        xs: 'px-space-sm py-space-xs text-ds-body-sm',
        sm: 'px-space-sm py-space-xs text-ds-body-md',
        md: 'px-space-md py-space-sm text-ds-body-md',
      },
    },
    defaultVariants: {
      size: 'sm',
    },
  }
)

export const styles = {
  themeDark: 'bg-ds-neutral-bold text-ds-inverse',
  themeLight: 'bg-ds-neutral text-ds-default',
  arrow: 'block -translate-y-px overflow-visible',
  arrowDark: 'fill-(--background-color-ds-neutral-bold)',
  arrowLight: 'fill-(--background-color-ds-neutral)',
}
