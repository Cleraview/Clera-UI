import { cva } from 'class-variance-authority'
import {
  elementRadius,
  elementVariants,
} from '@/components/_core/element-config'
import { tintIconColors, tintSurfaces } from '@/components/_core/tints'
import type { CalloutVariant } from './types'

const calloutVariants: Record<CalloutVariant, string> = {
  info: `${tintSurfaces.info} text-ds-default`,
  success: `${tintSurfaces.success} text-ds-default`,
  warning: `${tintSurfaces.warning} text-ds-default`,
  destructive: `${tintSurfaces.destructive} text-ds-default`,
  primary: `${tintSurfaces.primary} text-ds-default`,
  light: elementVariants.light,
  outlineInfo: elementVariants.outlineInfo,
  outlineSuccess: elementVariants.outlineSuccess,
  outlineWarning: elementVariants.outlineWarning,
  outlineDestructive: elementVariants.outlineDestructive,
  outlinePrimary: elementVariants.outlinePrimary,
  outlineLight: elementVariants.outlineLight,
}

export const calloutIconColors: Partial<Record<CalloutVariant, string>> =
  tintIconColors

export const calloutDescriptionColors: Record<CalloutVariant, string> = {
  info: 'text-ds-default',
  success: 'text-ds-default',
  warning: 'text-ds-default',
  destructive: 'text-ds-default',
  primary: 'text-ds-default',
  light: 'text-ds-subtle',
  outlineInfo: 'text-ds-subtle',
  outlineSuccess: 'text-ds-subtle',
  outlineWarning: 'text-ds-subtle',
  outlineDestructive: 'text-ds-subtle',
  outlinePrimary: 'text-ds-subtle',
  outlineLight: 'text-ds-subtlest',
}

export const calloutStyles = cva('gap-3 p-4', {
  variants: {
    variant: calloutVariants,
    rounded: elementRadius,
    fullWidth: {
      true: 'w-full',
      false: 'w-fit max-w-full min-w-64',
    },
  },
  defaultVariants: { variant: 'info', rounded: 'md', fullWidth: false },
})
