import { cva } from 'class-variance-authority'
import { elementHeights } from '@/components/_core/element-config'

const heights = elementHeights

export const buttonContentSizes = {
  xs: 'px-2 text-label-xs',
  sm: 'px-3 text-label-sm',
  md: 'px-3.5 text-label-md',
  lg: 'px-4 text-label-lg',
  xl: 'px-5 text-label-xl',
}

export const styles = {
  button: cva(
    'inline-flex items-center justify-center gap-1.5 border whitespace-nowrap font-bold! tracking-wide cursor-pointer transition-all duration-300 ease-in-out outline-none',
    {
      variants: {
        variant: {
          primary:
            'bg-ds-primary-bold hover:bg-ds-primary-bold-hovered active:bg-ds-primary-bold-pressed',
          outlinePrimary:
            'bg-transparent hover:bg-ds-primary active:bg-ds-primary-pressed/40 border-ds-brand text-ds-primary',

          secondary:
            'bg-ds-neutral-bold hover:bg-ds-neutral-bold-hovered active:bg-ds-neutral-bold-pressed text-ds-inverse',
          outlineSecondary:
            'bg-transparent hover:bg-ds-neutral active:bg-ds-neutral/40 border-ds-bold text-ds-default',

          success:
            'bg-ds-success-bold hover:bg-ds-success-bold-hovered active:bg-ds-success-bold-pressed',
          outlineSuccess:
            'bg-transparent hover:bg-ds-success active:bg-ds-success/40 border-ds-success text-ds-success',

          info: 'bg-ds-info-bold hover:bg-ds-info-bold-hovered active:bg-ds-info-bold-pressed',
          outlineInfo:
            'bg-transparent hover:bg-ds-info active:bg-ds-info/40 border-ds-info text-ds-info',

          warning:
            'bg-ds-warning-bold hover:bg-ds-warning-bold-hovered active:bg-ds-warning-bold-pressed text-ds-warning-inverse',
          outlineWarning:
            'bg-transparent hover:bg-ds-warning active:bg-ds-warning/40 border-ds-warning text-ds-warning',

          destructive:
            'bg-ds-destructive-bold hover:bg-ds-destructive-bold-hovered active:bg-ds-destructive-bold-pressed',
          outlineDestructive:
            'bg-transparent hover:bg-ds-destructive active:bg-ds-destructive/40 border-ds-destructive text-ds-destructive',

          light:
            'bg-ds-neutral hover:bg-ds-neutral-hovered active:bg-ds-neutral-hovered/60 text-ds-default',
          outlineLight:
            'bg-transparent hover:bg-ds-neutral active:bg-ds-neutral/40 border-ds-default text-ds-subtle',

          ghost: 'text-ds-default bg-transparent',
        },
        size: heights,
        rounded: {
          none: 'rounded-none',
          sm: 'rounded-sm',
          md: 'rounded-md',
          full: 'rounded-full',
        },
        disabled: {
          true: 'bg-ds-disabled! text-ds-subtlest disabled:cursor-not-allowed',
          false: '',
        },
        fullWidth: {
          true: 'w-full',
        },
      },
      compoundVariants: [
        { disabled: false, rounded: 'none', className: 'hover:rounded-md' },
        { disabled: false, rounded: 'sm', className: 'hover:rounded-lg' },
        { disabled: false, rounded: 'md', className: 'hover:rounded-xl' },

        {
          disabled: true,
          variant: [
            'outlinePrimary',
            'outlineSecondary',
            'outlineDestructive',
            'outlineLight',
            'outlineSuccess',
            'outlineInfo',
            'outlineWarning',
          ],
          className: 'bg-transparent! border-ds-disabled text-ds-disabled',
        },

        {
          disabled: true,
          variant: 'ghost',
          className: 'bg-transparent! text-ds-disabled',
        },

        {
          variant: ['primary', 'success', 'info', 'destructive'],
          className:
            'not-disabled:text-ds-inverse dark:not-disabled:text-ds-default',
        },

        {
          variant: [
            'primary',
            'destructive',
            'info',
            'secondary',
            'warning',
            'success',
            'ghost',
            'light',
          ],
          className: 'border-transparent',
        },
      ],
      defaultVariants: {
        variant: 'primary',
        size: 'md',
        fullWidth: false,
        disabled: false,
        rounded: 'md',
      },
    }
  ),
  loadingWrapper:
    'absolute flex gap-space-sm items-center justify-center cursor-not-allowed',
  loadingSpinner:
    'w-4 h-4 rounded-full inline-block border-t-[2px] border-r-[2px] border-ds-default dark:border-ds-inverse border-r-transparent box-border animate-spin',
  contentWrapper: 'flex gap-space-sm items-center justify-center',
  contentHidden: 'invisible',
  iconOnly: 'aspect-square',
  iconOnlyContent: 'px-0',
  contentReverse: 'flex-row-reverse',
  iconSpan: 'contents self-stretch',
}
