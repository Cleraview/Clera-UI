import { cva } from 'class-variance-authority'
import { FILLED_SURFACE } from '@/components/accordion/styles'

export const collapsibleGroupStyles = cva('flex flex-col', {
  variants: {
    dividers: {
      true: '[&>*:has([data-collapsible-trigger])~*:has([data-collapsible-trigger])]:border-t [&>*:has([data-collapsible-trigger])~*:has([data-collapsible-trigger])]:border-ds-default',
      false: '',
    },
  },
  defaultVariants: { dividers: false },
})

export const collapsibleStyles = {
  root: cva('text-ds-default', {
    variants: {
      variant: {
        outline: 'overflow-hidden border border-ds-default',
        filled: FILLED_SURFACE,
        ghost: '',
      },
    },
    defaultVariants: { variant: 'ghost' },
  }),
}
