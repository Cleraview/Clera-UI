import type { IconType } from 'react-icons'
import {
  RiAlertFill,
  RiCheckboxCircleFill,
  RiErrorWarningFill,
  RiInformationFill,
  RiSparkling2Fill,
} from 'react-icons/ri'

export type Tint = 'primary' | 'success' | 'info' | 'warning' | 'destructive'

export const tintSurfaces: Record<Tint, string> = {
  primary:
    'bg-[color-mix(in_oklab,var(--background-color-ds-primary)_65%,var(--background-color-ds-elevation-surface))]',
  success: 'bg-ds-success',
  info: 'bg-ds-info',
  warning: 'bg-ds-warning',
  destructive: 'bg-ds-destructive',
}

export const tintIconColors: Record<Tint, string> = {
  primary: 'text-(--fill-ds-icon-brand)',
  success: 'text-(--fill-ds-icon-success)',
  info: 'text-(--fill-ds-icon-info)',
  warning: 'text-(--fill-ds-icon-warning)',
  destructive: 'text-(--fill-ds-icon-destructive)',
}

export const tintIcons: Record<Tint, IconType> = {
  primary: RiSparkling2Fill,
  success: RiCheckboxCircleFill,
  info: RiInformationFill,
  warning: RiAlertFill,
  destructive: RiErrorWarningFill,
}
