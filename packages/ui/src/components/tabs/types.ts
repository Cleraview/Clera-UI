import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import type * as TabsPrimitive from '@radix-ui/react-tabs'

export type TabsVariant = 'underline' | 'segmented'

export type TabsSize = 'sm' | 'md'

export interface TabsAppearance {
  variant?: TabsVariant
  size?: TabsSize
  fullWidth?: boolean
}

export interface TabsSelection {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
}

export type TabsProps = Omit<
  ComponentPropsWithoutRef<typeof TabsPrimitive.Root>,
  keyof TabsSelection | 'orientation'
> &
  TabsSelection &
  TabsAppearance

export type TabsListProps = Omit<
  ComponentPropsWithoutRef<'div'>,
  keyof TabsSelection | 'dir'
> &
  TabsSelection &
  TabsAppearance & {
    dir?: 'ltr' | 'rtl'
    disabled?: boolean
  }

export type TabsTabProps = Omit<
  ComponentPropsWithoutRef<'button'>,
  'value' | 'type'
> & {
  value: string
  icon?: ReactNode
}

export type TabsPanelProps = ComponentPropsWithoutRef<
  typeof TabsPrimitive.Content
>
