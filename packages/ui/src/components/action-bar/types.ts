import type { ComponentPropsWithoutRef, ReactNode } from 'react'
import type { DropdownItemDef } from '@/components/dropdown-menu'

export type ActionBarPlacement = 'floating' | 'container' | 'inline'
export type ActionBarVariant = 'surface' | 'inverse'
export type ActionBarTone = 'default' | 'destructive'
export type ActionBarSlot =
  | 'position'
  | 'selection'
  | 'count'
  | 'selectAll'
  | 'clear'
  | 'actions'
  | 'action'
  | 'icon'
  | 'label'
  | 'separator'
  | 'menu'

export type ActionBarClassNames = Partial<Record<ActionBarSlot, string>>

export interface ActionBarItemBase {
  id?: string
  label: string
  icon?: ReactNode
  shortcut?: string
  tone?: ActionBarTone
  hideLabel?: boolean
  loading?: boolean
  disabled?: boolean
  className?: string
}

export interface ActionBarButtonAction extends ActionBarItemBase {
  type?: 'button'
  items?: never
  onSelect: () => void
}

export interface ActionBarMenuAction extends ActionBarItemBase {
  type?: 'menu'
  items: DropdownItemDef[]
  onSelect?: (value: string) => void
}

export interface ActionBarSeparatorAction {
  type: 'separator'
  id?: string
  className?: string
}

export type ActionBarAction =
  | ActionBarButtonAction
  | ActionBarMenuAction
  | ActionBarSeparatorAction

type ButtonAttributes = Omit<
  ComponentPropsWithoutRef<'button'>,
  'children' | 'onSelect' | 'aria-label'
>

export type ActionBarButtonProps = ButtonAttributes &
  Omit<ActionBarItemBase, 'id'>

export type ActionBarMenuProps = ActionBarButtonProps & {
  items: DropdownItemDef[]
  align?: 'start' | 'center' | 'end'
  onSelect?: (value: string) => void
}

export type ActionBarSeparatorProps = ComponentPropsWithoutRef<'div'>

export interface ActionBarBaseProps extends Omit<
  ComponentPropsWithoutRef<'div'>,
  'children' | 'dir' | 'aria-label'
> {
  count: number
  total?: number
  onClear: () => void
  onSelectAll?: () => void
  label?: string
  countLabel?: (count: number, total?: number) => string
  selectAllLabel?: (total?: number) => string
  clearLabel?: string
  placement?: ActionBarPlacement
  variant?: ActionBarVariant
  busy?: boolean
  clearOnEscape?: boolean
  classNames?: ActionBarClassNames
}

export interface ActionBarWithActionsProps extends ActionBarBaseProps {
  actions: ActionBarAction[]
  children?: never
}

export interface ActionBarWithChildrenProps extends ActionBarBaseProps {
  actions?: never
  children: ReactNode
}

export type ActionBarProps =
  | ActionBarWithActionsProps
  | ActionBarWithChildrenProps
