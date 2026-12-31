import type { HTMLAttributes, ReactNode } from 'react'
import type {
  ElementRadius,
  ElementVariant,
} from '@/components/_core/element-config'

export type BannerActionPlacement = 'side' | 'bottom'
export type BannerActionDirection = 'horizontal' | 'vertical'
export type BannerContentAlign = 'start' | 'center'
export type BannerLayout = 'stacked' | 'inline'
export type BannerSubtleVariant =
  | 'subtlePrimary'
  | 'subtleSuccess'
  | 'subtleInfo'
  | 'subtleWarning'
  | 'subtleDestructive'
export type BannerVariant = ElementVariant | BannerSubtleVariant
export type BannerRole = 'alert' | 'status' | 'region' | 'note'
export type BannerSlot =
  | 'icon'
  | 'main'
  | 'content'
  | 'title'
  | 'description'
  | 'action'
  | 'details'
  | 'toggle'
  | 'close'

export interface BannerCloseOptions {
  label?: string
  icon?: ReactNode
  tooltip?: ReactNode | false
}

export interface BannerCollapseOptions {
  expandLabel?: string
  collapseLabel?: string
  icon?: ReactNode
  tooltip?: boolean
}

export type BannerClassNames = Partial<Record<BannerSlot, string>>

export interface BannerProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'title' | 'role' | 'children'
> {
  title?: ReactNode
  description?: ReactNode
  details?: ReactNode
  icon?: ReactNode
  iconLabel?: string
  action?: ReactNode
  actionPlacement?: BannerActionPlacement
  actionDirection?: BannerActionDirection
  truncate?: boolean
  variant?: BannerVariant
  rounded?: ElementRadius
  fullWidth?: boolean
  align?: BannerContentAlign
  layout?: BannerLayout
  role?: BannerRole
  closable?: boolean | BannerCloseOptions
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  collapsible?: boolean | BannerCollapseOptions
  expanded?: boolean
  defaultExpanded?: boolean
  onExpandedChange?: (expanded: boolean) => void
  classNames?: BannerClassNames
}
