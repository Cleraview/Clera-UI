import type { HTMLAttributes, ReactNode } from 'react'
import type { ElementRadius } from '@/components/_core/element-config'

export type AccordionVariant = 'outline' | 'separated' | 'filled' | 'ghost'
export type AccordionIndicatorShape = 'chevron' | 'plus'
export type AccordionIndicatorRender = (state: { isOpen: boolean }) => ReactNode
export type AccordionIndicator =
  | AccordionIndicatorShape
  | AccordionIndicatorRender
  | Exclude<ReactNode, string>
export type AccordionContentStyle = 'plain' | 'inset'
export type AccordionIconAlign = 'start' | 'center'
export type AccordionSize = 'sm' | 'md' | 'lg'
export type AccordionIndicatorPosition = 'start' | 'end'
export type AccordionHeadingLevel = 2 | 3 | 4 | 5 | 6
export type AccordionSlot =
  | 'item'
  | 'header'
  | 'trigger'
  | 'icon'
  | 'title'
  | 'description'
  | 'indicator'
  | 'action'
  | 'content'

export type AccordionClassNames = Partial<Record<AccordionSlot, string>>

export interface AccordionItem {
  value: string
  title: ReactNode
  description?: ReactNode
  icon?: ReactNode
  content: ReactNode
  action?: ReactNode
  indicator?: AccordionIndicator
  disabled?: boolean
}

interface AccordionBaseProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'defaultValue' | 'dir' | 'onChange'
> {
  items: AccordionItem[]
  variant?: AccordionVariant
  size?: AccordionSize
  rounded?: ElementRadius
  indicator?: AccordionIndicator
  indicatorPosition?: AccordionIndicatorPosition
  contentStyle?: AccordionContentStyle
  iconAlign?: AccordionIconAlign
  headingLevel?: AccordionHeadingLevel
  hoverEffect?: boolean
  disabled?: boolean
  classNames?: AccordionClassNames
}

export interface AccordionSingleProps extends AccordionBaseProps {
  type?: 'single'
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  collapsible?: boolean
}

export interface AccordionMultipleProps extends AccordionBaseProps {
  type: 'multiple'
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
}

export type AccordionProps = AccordionSingleProps | AccordionMultipleProps
