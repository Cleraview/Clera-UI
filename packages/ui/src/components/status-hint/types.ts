import type { HTMLAttributes, ReactNode } from 'react'
import type { Tint } from '@/components/_core/tints'
import type {
  PopoverAlign,
  PopoverOpenOn,
  PopoverSide,
} from '@/components/popover'

export type StatusHintVariant = Tint | 'neutral'
export type StatusHintAppearance = 'tinted' | 'plain'
export type StatusHintSize = 'sm' | 'md'
export type StatusHintPopoverSize = 'sm' | 'md' | 'lg'
export type StatusHintSlot =
  | 'icon'
  | 'text'
  | 'label'
  | 'description'
  | 'indicator'
  | 'popover'
  | 'title'
  | 'content'

export type StatusHintClassNames = Partial<Record<StatusHintSlot, string>>

export interface StatusHintProps extends Omit<
  HTMLAttributes<HTMLElement>,
  'title' | 'children'
> {
  label: ReactNode
  description?: ReactNode
  variant?: StatusHintVariant
  appearance?: StatusHintAppearance
  size?: StatusHintSize
  icon?: ReactNode
  title?: ReactNode
  children?: ReactNode
  openOn?: PopoverOpenOn
  side?: PopoverSide
  align?: PopoverAlign
  popoverSize?: StatusHintPopoverSize
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  classNames?: StatusHintClassNames
}
