import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/utils'
import {
  type ChoiceSize,
  choiceSizes,
  choiceSlot,
} from '@/components/_core/sizes'

export const checkboxGroupVariants = cva('w-full', {
  variants: {
    layout: {
      vertical: 'flex flex-col',
      horizontal: 'flex flex-row',
    },
    gap: {
      sm: 'gap-space-sm',
      md: 'gap-space-md',
      lg: 'gap-space-lg',
    },
  },
  defaultVariants: {
    layout: 'vertical',
    gap: 'md',
  },
})

export type CheckboxGroupVariantProps = VariantProps<
  typeof checkboxGroupVariants
>

export const styles = {
  container: (start: boolean, size: ChoiceSize) =>
    cn(
      'relative inline-flex cursor-pointer flex flex-[auto_1]',
      choiceSizes[size].text,
      choiceSizes[size].gap,
      start ? 'items-start' : 'items-center'
    ),
  slot: choiceSlot,
  disabledContainer: 'cursor-not-allowed opacity-60',

  rootBase: (size: ChoiceSize) =>
    cn(
      'peer inline-flex items-center justify-center appearance-none rounded-sm border border-ds-input transition-all',
      choiceSizes[size].box
    ),
  rootChecked:
    'data-[state=checked]:bg-ds-selected-bold data-[state=checked]:border-ds-selected',
  rootFocus:
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
  rootDisabled:
    'data-[state=checked]:bg-ds-disabled data-[state=checked]:border-ds-disabled cursor-not-allowed',
  rootDefaultCursor: 'cursor-pointer',

  indicator: 'flex items-center justify-center',
  indicatorIcon: (size: ChoiceSize) =>
    cn('text-ds-inverse dark:text-ds-default', choiceSizes[size].mark),

  labelBase: 'text-ds-disabled select-none',
  labelDisabledCursor: 'pointer-events-none [&>*]:text-ds-disabled!',
  labelDefaultCursor: 'cursor-pointer text-ds-default ',
}

export default styles
