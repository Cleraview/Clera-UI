import type { HTMLAttributes, ReactNode } from 'react'

export type MessageActionPlacement = 'side' | 'bottom'
export type MessageActionDirection = 'horizontal' | 'vertical'
export type MessageAlign = 'start' | 'center'
export type MessageLayout = 'stacked' | 'inline'
export type MessageRole = 'alert' | 'status' | 'region' | 'note'
export type MessageSlot =
  | 'icon'
  | 'main'
  | 'content'
  | 'title'
  | 'description'
  | 'action'
  | 'details'
  | 'toggle'
  | 'close'

export interface MessageCloseOptions {
  label?: string
  icon?: ReactNode
  tooltip?: ReactNode | false
}

export interface MessageCollapseOptions {
  expandLabel?: string
  collapseLabel?: string
  icon?: ReactNode
  tooltip?: boolean
}

export type MessageRootAttributes = Omit<
  HTMLAttributes<HTMLDivElement>,
  'title' | 'role' | 'children'
>

export interface MessageProps extends MessageRootAttributes {
  title?: ReactNode
  description?: ReactNode
  details?: ReactNode
  icon?: ReactNode
  iconLabel?: string
  action?: ReactNode
  actionPlacement?: MessageActionPlacement
  actionDirection?: MessageActionDirection
  truncate?: boolean
  align?: MessageAlign
  layout?: MessageLayout
  role: MessageRole
  closable?: boolean | MessageCloseOptions
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  collapsible?: boolean | MessageCollapseOptions
  expanded?: boolean
  defaultExpanded?: boolean
  onExpandedChange?: (expanded: boolean) => void
  iconClassName?: string
  descriptionClassName?: string
  classNames?: Partial<Record<MessageSlot, string>>
}
