import type { IconType } from 'react-icons'
import {
  RiAlertFill,
  RiAlertLine,
  RiCheckboxCircleFill,
  RiCheckboxCircleLine,
  RiErrorWarningFill,
  RiErrorWarningLine,
  RiInformationFill,
  RiInformationLine,
  RiSparkling2Fill,
} from 'react-icons/ri'
import type { BannerVariant } from '@/components/banner/types'

const BANNER_ICONS: Partial<Record<BannerVariant, IconType>> = {
  success: RiCheckboxCircleLine,
  outlineSuccess: RiCheckboxCircleLine,
  warning: RiAlertLine,
  outlineWarning: RiAlertLine,
  destructive: RiErrorWarningLine,
  outlineDestructive: RiErrorWarningLine,
  subtlePrimary: RiSparkling2Fill,
  subtleSuccess: RiCheckboxCircleFill,
  subtleInfo: RiInformationFill,
  subtleWarning: RiAlertFill,
  subtleDestructive: RiErrorWarningFill,
}

export const defaultBannerIcon = (variant: BannerVariant) => {
  const Icon = BANNER_ICONS[variant] ?? RiInformationLine
  return <Icon />
}
