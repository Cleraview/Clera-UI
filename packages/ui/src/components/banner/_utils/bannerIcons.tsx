import type { IconType } from 'react-icons'
import {
  RiCheckboxCircleLine,
  RiErrorWarningLine,
  RiInformationLine,
  RiAlertLine,
} from 'react-icons/ri'
import type { ElementVariant } from '@/components/_core/element-config'

const BANNER_ICONS: Partial<Record<ElementVariant, IconType>> = {
  success: RiCheckboxCircleLine,
  outlineSuccess: RiCheckboxCircleLine,
  warning: RiAlertLine,
  outlineWarning: RiAlertLine,
  destructive: RiErrorWarningLine,
  outlineDestructive: RiErrorWarningLine,
}

export const defaultBannerIcon = (variant: ElementVariant) => {
  const Icon = BANNER_ICONS[variant] ?? RiInformationLine
  return <Icon />
}
