import type { ReactNode } from 'react'
import type { ElementRadius } from '@/components/_core/element-config'
import type {
  MessageActionDirection,
  MessageActionPlacement,
  MessageCloseOptions,
  MessageCollapseOptions,
  MessageRole,
  MessageRootAttributes,
  MessageSlot,
} from '@/components/_core/message'

export type CalloutTintedVariant =
  | 'info'
  | 'success'
  | 'warning'
  | 'destructive'
  | 'primary'
  | 'light'
export type CalloutOutlineVariant =
  | 'outlineInfo'
  | 'outlineSuccess'
  | 'outlineWarning'
  | 'outlineDestructive'
  | 'outlinePrimary'
  | 'outlineLight'
export type CalloutVariant = CalloutTintedVariant | CalloutOutlineVariant
export type CalloutActionPlacement = MessageActionPlacement
export type CalloutActionDirection = MessageActionDirection
export type CalloutRole = MessageRole
export type CalloutCloseOptions = MessageCloseOptions
export type CalloutCollapseOptions = MessageCollapseOptions
export type CalloutSlot = MessageSlot
export type CalloutClassNames = Partial<Record<CalloutSlot, string>>

export interface CalloutProps extends MessageRootAttributes {
  title?: ReactNode
  description?: ReactNode
  details?: ReactNode
  icon?: ReactNode
  iconLabel?: string
  action?: ReactNode
  actionPlacement?: CalloutActionPlacement
  actionDirection?: CalloutActionDirection
  truncate?: boolean
  variant?: CalloutVariant
  rounded?: ElementRadius
  fullWidth?: boolean
  role?: CalloutRole
  closable?: boolean | CalloutCloseOptions
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  collapsible?: boolean | CalloutCollapseOptions
  expanded?: boolean
  defaultExpanded?: boolean
  onExpandedChange?: (expanded: boolean) => void
  classNames?: CalloutClassNames
}
