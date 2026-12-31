import type { HTMLAttributes, ReactNode } from 'react'
import type { ElementRadius } from '@/components/_core/element-config'
import type {
  AccordionContentStyle,
  AccordionIconAlign,
  AccordionIndicator,
  AccordionIndicatorPosition,
  AccordionHeadingLevel,
  AccordionSize,
  AccordionSlot,
} from '@/components/accordion'
import type { CollapsibleGroupDensity } from '@/contexts/collapsible-group/CollapsibleGroupContext'

export type CollapsibleVariant = 'outline' | 'filled' | 'ghost'
export type CollapsibleSlot = Exclude<AccordionSlot, 'item'>
export type CollapsibleClassNames = Partial<Record<CollapsibleSlot, string>>

export interface CollapsibleProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'title' | 'children'
> {
  title: ReactNode
  description?: ReactNode
  icon?: ReactNode
  action?: ReactNode
  children: ReactNode
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  disabled?: boolean
  variant?: CollapsibleVariant
  size?: AccordionSize
  rounded?: ElementRadius
  indicator?: AccordionIndicator
  indicatorPosition?: AccordionIndicatorPosition
  contentStyle?: AccordionContentStyle
  iconAlign?: AccordionIconAlign
  headingLevel?: AccordionHeadingLevel
  hoverEffect?: boolean
  classNames?: CollapsibleClassNames
  value?: string
}

interface CollapsibleGroupBaseProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'defaultValue' | 'dir' | 'onChange'
> {
  density?: CollapsibleGroupDensity
  dividers?: boolean
  children: ReactNode
}

export interface CollapsibleGroupSingleProps extends CollapsibleGroupBaseProps {
  type?: 'single'
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  collapsible?: boolean
}

export interface CollapsibleGroupMultipleProps extends CollapsibleGroupBaseProps {
  type: 'multiple'
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
}

export type CollapsibleGroupProps =
  | CollapsibleGroupSingleProps
  | CollapsibleGroupMultipleProps
