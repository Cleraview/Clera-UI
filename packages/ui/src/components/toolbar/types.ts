import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import type * as ToolbarPrimitive from '@radix-ui/react-toolbar'
import type { DropdownItemDef } from '@/components/dropdown-menu'

export type ToolbarRadius = 'none' | 'md' | 'full'
export type ToolbarVariant = 'floating' | 'outline' | 'plain'
export type ToolbarSize = 'sm' | 'md'
export type ToolbarOrientation = 'horizontal' | 'vertical'
export type ToolbarPlacement =
  | 'inline'
  | 'top-start'
  | 'top-center'
  | 'top-end'
  | 'bottom-start'
  | 'bottom-center'
  | 'bottom-end'
  | 'left'
  | 'right'

export interface ToolbarProps extends Omit<
  ComponentPropsWithoutRef<typeof ToolbarPrimitive.Root>,
  'orientation'
> {
  'aria-label'?: string
  radius?: ToolbarRadius
  variant?: ToolbarVariant
  size?: ToolbarSize
  orientation?: ToolbarOrientation
  placement?: ToolbarPlacement
}

type TextContent = {
  children: ReactNode
  label?: string
}

type IconOnlyContent = {
  children?: undefined
  label: string
}

export type ToolbarItemContent = (TextContent | IconOnlyContent) & {
  icon?: ReactNode
  shortcut?: string
}

export type ToolbarButtonProps = Omit<
  ComponentPropsWithoutRef<typeof ToolbarPrimitive.Button>,
  'children'
> &
  ToolbarItemContent

export type ToolbarToggleProps = Omit<
  ComponentPropsWithoutRef<typeof ToolbarPrimitive.Button>,
  'children' | 'onChange'
> &
  ToolbarItemContent & {
    pressed?: boolean
    defaultPressed?: boolean
    onPressedChange?: (pressed: boolean) => void
  }

export type ToolbarToggleGroupProps = ComponentPropsWithoutRef<
  typeof ToolbarPrimitive.ToggleGroup
>

export type ToolbarToggleItemProps = Omit<
  ComponentPropsWithoutRef<typeof ToolbarPrimitive.ToggleItem>,
  'children'
> &
  ToolbarItemContent

export type ToolbarLinkProps = Omit<
  ComponentPropsWithoutRef<typeof ToolbarPrimitive.Link>,
  'children'
> &
  ToolbarItemContent

export type ToolbarSeparatorProps = ComponentPropsWithoutRef<
  typeof ToolbarPrimitive.Separator
>

export type ToolbarMenuProps = Omit<
  ComponentPropsWithoutRef<typeof ToolbarPrimitive.Button>,
  'children' | 'onSelect'
> & {
  icon?: ReactNode
  label: string
  shortcut?: string
  children?: ReactNode
  items: DropdownItemDef[]
  align?: 'start' | 'center' | 'end'
  onSelect?: (value: string) => void
}
