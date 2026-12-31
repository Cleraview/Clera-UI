import type {
  AnchorHTMLAttributes,
  HTMLAttributes,
  MouseEvent,
  ReactNode,
} from 'react'
import type { ScrollSpyOffset } from '@/hooks/layout/use-scroll-spy'

export type ScrollSpyVariant =
  | 'line'
  | 'plain'
  | 'pill'
  | 'progress'
  | 'ticks'
  | 'dots'
  | 'bar'
export type ScrollSpySize = 'sm' | 'md'
export type ScrollSpyAlign = 'start' | 'end'
export type ScrollSpySlot =
  | 'panel'
  | 'title'
  | 'list'
  | 'item'
  | 'link'
  | 'label'
  | 'tick'
  | 'dot'
  | 'indicator'

export type ScrollSpyItemSlot = Exclude<
  ScrollSpySlot,
  'panel' | 'title' | 'list'
>

export interface ScrollSpyItem {
  id: string
  label: ReactNode
  children?: ScrollSpyItem[]
  classNames?: Partial<Record<ScrollSpyItemSlot, string>>
}

export interface ScrollSpyBaseProps extends Omit<
  HTMLAttributes<HTMLElement>,
  'title' | 'children'
> {
  title?: ReactNode
  label?: string
  offset?: ScrollSpyOffset
  align?: ScrollSpyAlign
  size?: ScrollSpySize
  onActiveChange?: (id: string) => void
  classNames?: Partial<Record<ScrollSpySlot, string>>
}

export interface ScrollSpyWithItemsProps extends ScrollSpyBaseProps {
  items: ScrollSpyItem[]
  variant?: ScrollSpyVariant
  children?: never
}

export interface ScrollSpyWithChildrenProps extends ScrollSpyBaseProps {
  items?: never
  variant?: Exclude<ScrollSpyVariant, 'ticks' | 'dots'>
  children: ReactNode
}

export type ScrollSpyProps =
  | ScrollSpyWithItemsProps
  | ScrollSpyWithChildrenProps

export interface ScrollSpyItemProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  target: string
  asChild?: boolean
}

export interface ScrollSpyListContext {
  activeId: string | null
  variant: ScrollSpyVariant
  align: ScrollSpyAlign
  isOpen: boolean
  classNames: ScrollSpyProps['classNames']
  onLinkClick: (event: MouseEvent<HTMLElement>, id: string) => void
}

export interface ScrollSpyLinkProps extends ScrollSpyListContext {
  item: ScrollSpyItem
  isNested: boolean
}
