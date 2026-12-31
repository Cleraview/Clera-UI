import type { IconType } from 'react-icons'
import {
  RiAlertLine,
  RiCheckboxCircleLine,
  RiErrorWarningLine,
  RiInformationLine,
} from 'react-icons/ri'
import { tintIcons } from '@/components/_core/tints'
import type { BannerVariant } from './types'

const BANNER_ICONS: Partial<Record<BannerVariant, IconType>> = {
  success: RiCheckboxCircleLine,
  outlineSuccess: RiCheckboxCircleLine,
  warning: RiAlertLine,
  outlineWarning: RiAlertLine,
  destructive: RiErrorWarningLine,
  outlineDestructive: RiErrorWarningLine,
  subtlePrimary: tintIcons.primary,
  subtleSuccess: tintIcons.success,
  subtleInfo: tintIcons.info,
  subtleWarning: tintIcons.warning,
  subtleDestructive: tintIcons.destructive,
}

interface BannerIconProps {
  variant: BannerVariant
}

export const BannerIcon = ({ variant }: BannerIconProps) => {
  const Icon = BANNER_ICONS[variant] ?? RiInformationLine
  return <Icon />
}
