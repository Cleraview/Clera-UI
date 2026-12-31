import { cva } from 'class-variance-authority'
import {
  elementRadius,
  elementVariants,
} from '@/components/_core/element-config'
import type { BannerVariant } from './types'

export const bannerVariants = {
  primary: `${elementVariants.primary} text-ds-inverse`,
  secondary: elementVariants.secondary,
  success: `${elementVariants.success} text-ds-inverse`,
  info: `${elementVariants.info} text-ds-inverse`,
  warning: elementVariants.warning,
  destructive: `${elementVariants.destructive} text-ds-inverse`,
  light: elementVariants.light,
} satisfies Record<BannerVariant, string>

export const bannerDescriptionColors: Record<BannerVariant, string> = {
  primary: 'text-ds-inverse',
  secondary: 'text-ds-inverse',
  success: 'text-ds-inverse',
  info: 'text-ds-inverse',
  warning: 'text-ds-warning-inverse',
  destructive: 'text-ds-inverse',
  light: 'text-ds-subtle',
}

export const bannerStyles = cva('w-full gap-2 p-2.5', {
  variants: {
    variant: bannerVariants,
    rounded: elementRadius,
  },
  defaultVariants: { variant: 'primary', rounded: 'none' },
})
