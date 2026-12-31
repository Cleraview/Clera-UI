import type { ReactNode } from 'react'
import type { MessageProps } from '@/components/_core/message/types'

export const DEFAULT_EXPAND_LABEL = 'Show details'
export const DEFAULT_COLLAPSE_LABEL = 'Hide details'

export interface ResolvedCollapseOptions {
  expandLabel: string
  collapseLabel: string
  icon?: ReactNode
  hasTooltip: boolean
}

export const resolveCollapseOptions = (
  collapsible: MessageProps['collapsible']
): ResolvedCollapseOptions | null => {
  if (!collapsible) return null
  const options = collapsible === true ? {} : collapsible
  return {
    expandLabel: options.expandLabel ?? DEFAULT_EXPAND_LABEL,
    collapseLabel: options.collapseLabel ?? DEFAULT_COLLAPSE_LABEL,
    icon: options.icon,
    hasTooltip: options.tooltip ?? true,
  }
}
