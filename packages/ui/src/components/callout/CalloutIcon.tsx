import type { IconType } from 'react-icons'
import {
  RiAlertLine,
  RiCheckboxCircleLine,
  RiErrorWarningLine,
  RiInformationFill,
  RiInformationLine,
} from 'react-icons/ri'
import { tintIcons } from '@/components/_core/tints'
import type { CalloutVariant } from './types'

const CALLOUT_ICONS: Record<CalloutVariant, IconType> = {
  ...tintIcons,
  light: RiInformationFill,
  outlineInfo: RiInformationLine,
  outlineSuccess: RiCheckboxCircleLine,
  outlineWarning: RiAlertLine,
  outlineDestructive: RiErrorWarningLine,
  outlinePrimary: RiInformationLine,
  outlineLight: RiInformationLine,
}

interface CalloutIconProps {
  variant: CalloutVariant
}

export const CalloutIcon = ({ variant }: CalloutIconProps) => {
  const Icon = CALLOUT_ICONS[variant]
  return <Icon />
}
