import type { IconType } from 'react-icons'
import {
  RiAlertLine,
  RiCheckboxCircleLine,
  RiErrorWarningLine,
  RiInformationLine,
} from 'react-icons/ri'
import type { BannerVariant } from './types'

const BANNER_ICONS: Partial<Record<BannerVariant, IconType>> = {
  success: RiCheckboxCircleLine,
  warning: RiAlertLine,
  destructive: RiErrorWarningLine,
}

interface BannerIconProps {
  variant: BannerVariant
}

export const BannerIcon = ({ variant }: BannerIconProps) => {
  const Icon = BANNER_ICONS[variant] ?? RiInformationLine
  return <Icon />
}
