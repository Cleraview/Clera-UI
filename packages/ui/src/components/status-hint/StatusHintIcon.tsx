import { RiInformationFill } from 'react-icons/ri'
import { tintIcons } from '@/components/_core/tints'
import type { StatusHintVariant } from './types'

const STATUS_HINT_ICONS = { ...tintIcons, neutral: RiInformationFill }

interface StatusHintIconProps {
  variant: StatusHintVariant
}

export const StatusHintIcon = ({ variant }: StatusHintIconProps) => {
  const Icon = STATUS_HINT_ICONS[variant]
  return <Icon />
}
