import type { ReactNode } from 'react'
import type { MessageProps } from '@/components/_core/message/types'

export const DEFAULT_CLOSE_LABEL = 'Close'

export interface ResolvedCloseOptions {
  label: string
  icon?: ReactNode
  tooltip: ReactNode | false
}

export const resolveCloseOptions = (
  closable: MessageProps['closable']
): ResolvedCloseOptions | null => {
  if (!closable) return null
  const options = closable === true ? {} : closable
  const label = options.label ?? DEFAULT_CLOSE_LABEL
  return {
    label,
    icon: options.icon,
    tooltip: options.tooltip === undefined ? label : options.tooltip,
  }
}
