import { cn } from '@/utils/tailwind'
import {
  elementMenuItemPaddings,
  elementTextSizes,
  elementIconSizes,
} from '@/components/_core/element-config'

export const styles = {
  subTrigger: cn(
    'flex cursor-default select-none items-center rounded-sm text-ds-default outline-none',
    'hover:bg-ds-neutral-subtle-hovered focus:bg-ds-neutral-subtle-hovered data-[state=open]:bg-ds-neutral-subtle-hovered',
    elementMenuItemPaddings.default,
    elementTextSizes.md
  ),
  subContent: cn(
    'z-[10000] min-w-[8rem] overflow-hidden rounded-md border border-ds-default bg-ds-elevation-surface shadow-ds-elevation-overlay animate-in slide-in-from-left-1 motion-reduce:animate-none p-space-xs'
  ),
  content: cn(
    'z-[10000] min-w-[8rem] overflow-hidden rounded-md border border-ds-default bg-ds-elevation-surface shadow-ds-elevation-overlay animate-in fade-in-80 motion-reduce:animate-none'
  ),
  item: cn(
    'relative flex select-none items-center rounded-sm outline-none transition-colors',
    'text-ds-default cursor-pointer',
    'hover:bg-ds-neutral-subtle-hovered hover:text-ds-default',
    'focus:bg-ds-neutral-subtle-hovered focus:text-ds-default',
    'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
    elementMenuItemPaddings.default,
    elementTextSizes.md
  ),
  checkboxItem: cn(
    'relative flex select-none items-center outline-none transition-colors text-ds-default cursor-pointer',
    'hover:bg-ds-neutral-subtle-hovered hover:text-ds-default',
    'focus:bg-ds-neutral-subtle-hovered focus:text-ds-default',
    'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
    elementMenuItemPaddings.indicator,
    elementTextSizes.md
  ),
  radioItem: cn(
    'relative flex select-none items-center rounded-sm outline-none transition-colors text-ds-default cursor-pointer',
    'hover:bg-ds-neutral-subtle-hovered hover:text-ds-default',
    'focus:bg-ds-neutral-subtle-hovered focus:text-ds-default',
    'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
    elementMenuItemPaddings.indicator,
    elementTextSizes.md
  ),
  label: cn(
    elementMenuItemPaddings.default,
    elementTextSizes.md,
    'font-semibold text-ds-default'
  ),
  separator: 'my-1 h-px bg-ds-neutral-subtle-pressed',
  subTriggerInset: 'pl-space-md',
  itemJustify: 'justify-between',
  itemInner: 'flex items-center',
  itemInset: 'pl-space-md',
  chevronSmall: 'absolute right-2 h-4 w-4 text-ds-subtle',
  labelGroup: 'flex items-center w-full pl-space-lg',
  labelGroupNoPad: 'flex items-center w-full',
  labelGroupCheckbox: 'flex items-center w-full pl-space-md',
  labelAndChevron: 'flex items-center w-full justify-between',
  labelAndShortcut: 'flex items-center w-full justify-between',
  iconWrapper: cn(
    'absolute left-3 flex items-center justify-center',
    elementIconSizes.sm
  ),
  iconWrapperRadio: cn(
    'absolute left-4 flex items-center justify-center',
    elementIconSizes.sm
  ),
  itemIcon: cn('mr-2', elementIconSizes.sm),

  checkboxIcon: 'h-4 w-4',
  checkboxIconChecked: 'fill-ds-icon-accent-violet dark:fill-ds-icon',
  checkboxIconDefault: 'fill-ds-icon',
  checkboxRoundedSingle: 'rounded-sm',
  checkboxRoundedTop: 'rounded-t-sm',
  checkboxRoundedMiddle: 'rounded-none',
  checkboxRoundedBottom: 'rounded-b-sm',
  radioIcon: 'h-2 w-2 text-(--fill-ds-icon-brand)',
  radioIconChecked: 'text-(--fill-ds-icon-accent-violet)',
  itemSelected:
    'data-[state=checked]:bg-ds-selected data-[state=checked]:text-ds-default data-[state=checked]:hover:bg-ds-selected data-[state=checked]:focus:bg-ds-selected',
  shortcut: 'ml-auto text-ds-label-sm tracking-widest text-ds-subtle',
  contentPadding: 'p-space-xs',
}
