import { cn } from '@/utils/tailwind'
import type { FieldSize } from '@/components/_core/field-config'
import {
  fieldPaddings,
  floatingLabelBaseText,
} from '@/components/_core/field-config'
import {
  elementMenuItemPaddings,
  elementTextSizes,
} from '@/components/_core/element-config'

const tagSizes: Record<FieldSize, string> = {
  sm: 'h-4 text-ds-label-xs gap-0.5 pl-1.5 pr-0.5',
  md: 'h-5 text-ds-label-sm gap-0.5 pl-1.5 pr-0.5',
  lg: 'h-6 text-ds-label-md gap-1 pl-2 pr-1',
}

const removeSizes: Record<FieldSize, string> = {
  sm: 'size-3.5',
  md: 'size-4',
  lg: 'size-5',
}

export const styles = {
  field: (inputSize: FieldSize, disabled?: boolean, readOnly?: boolean) =>
    cn(
      'relative flex flex-wrap items-center gap-1 min-w-[20ch]',
      fieldPaddings[inputSize],
      disabled
        ? 'cursor-not-allowed'
        : readOnly
          ? 'cursor-default'
          : 'cursor-text'
    ),

  tagList: 'contents',

  tag: (inputSize: FieldSize, highlighted?: boolean, disabled?: boolean) =>
    cn(
      'inline-flex max-w-full items-center rounded-sm font-medium transition-colors',
      tagSizes[inputSize],
      disabled
        ? 'bg-ds-disabled text-ds-disabled pr-1.5'
        : highlighted
          ? 'bg-ds-selected text-ds-selected ring-2 ring-(--border-color-ds-focused)'
          : 'bg-ds-neutral text-ds-default'
    ),

  tagStatic: 'pr-1.5',

  tagLabel: 'truncate',

  remove: (inputSize: FieldSize) =>
    cn(
      'inline-flex shrink-0 cursor-pointer items-center justify-center rounded-xs text-ds-subtle outline-none hover:bg-ds-neutral-hovered hover:text-ds-default focus-visible:ring-2 focus-visible:ring-(--border-color-ds-focused)',
      removeSizes[inputSize]
    ),

  removeIcon: 'size-3',

  input: (inputSize: FieldSize, hasError?: boolean, active?: boolean) =>
    cn(
      'min-w-[6ch] flex-1 border-none bg-transparent p-0 outline-none',
      floatingLabelBaseText[inputSize],
      hasError ? 'text-ds-destructive' : 'text-ds-default',
      active ? 'placeholder:text-ds-subtlest' : 'placeholder:text-transparent',
      'disabled:cursor-not-allowed read-only:cursor-default'
    ),

  popoverContent:
    'w-(--radix-popover-trigger-width) z-[10000] rounded-md border border-ds-default bg-ds-elevation-surface shadow-md animate-in fade-in-0 zoom-in-95 motion-reduce:animate-none',

  list: 'max-h-60 overflow-y-auto ds-scrollbar p-space-xs',

  option: cn(
    'relative flex cursor-pointer select-none items-center rounded-sm text-ds-default outline-none transition-colors aria-selected:bg-ds-neutral-subtle-hovered',
    'data-disabled:cursor-not-allowed data-disabled:text-ds-disabled',
    elementTextSizes.md,
    elementMenuItemPaddings.default
  ),

  optionLabel: 'flex-1 truncate',

  empty: 'py-4 text-center text-ds-body-md text-ds-subtle',

  message: 'mt-1 text-ds-label-md text-ds-destructive',

  srOnly: 'sr-only',
}
