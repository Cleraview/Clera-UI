import type { ReactNode } from 'react'
import type {
  ElementRadius,
  ElementVariant,
} from '@/components/_core/element-config'
import type {
  MessageAlign,
  MessageCloseOptions,
  MessageLayout,
  MessageRole,
  MessageRootAttributes,
  MessageSlot,
} from '@/components/_core/message'

export type BannerVariant = Extract<
  ElementVariant,
  | 'primary'
  | 'secondary'
  | 'success'
  | 'info'
  | 'warning'
  | 'destructive'
  | 'light'
>
export type BannerContentAlign = MessageAlign
export type BannerLayout = MessageLayout
export type BannerRole = MessageRole
export type BannerCloseOptions = MessageCloseOptions
export type BannerSlot = Exclude<MessageSlot, 'details' | 'toggle'>
export type BannerClassNames = Partial<Record<BannerSlot, string>>

export interface BannerProps extends MessageRootAttributes {
  title?: ReactNode
  description?: ReactNode
  icon?: ReactNode
  iconLabel?: string
  action?: ReactNode
  truncate?: boolean
  variant?: BannerVariant
  rounded?: ElementRadius
  align?: BannerContentAlign
  layout?: BannerLayout
  role?: BannerRole
  closable?: boolean | BannerCloseOptions
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  classNames?: BannerClassNames
}
