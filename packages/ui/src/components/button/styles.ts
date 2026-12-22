import { cva } from 'class-variance-authority'
import { cn } from '@/utils/tailwind'
import {
  type ControlSize,
  controlClass,
  controlContent,
  controlWeights,
} from '@/components/_core/sizes'
import { focusRing } from '@/components/_core/focus'

const sizeVariants = (build: (size: ControlSize) => string) => ({
  xs: build('xs'),
  sm: build('sm'),
  md: build('md'),
  lg: build('lg'),
  xl: build('xl'),
})

const heights = sizeVariants(size => controlClass(size, 'text', 'py'))

export const buttonContentSizes = sizeVariants(size =>
  cn(controlClass(size, 'px', 'gap'), controlContent)
)

export const buttonIconOnlySizes = sizeVariants(size =>
  controlClass(size, 'squarePx')
)

export type ButtonIconTone =
  | 'default'
  | 'subtle'
  | 'primary'
  | 'info'
  | 'success'
  | 'warning'
  | 'destructive'

export const styles = {
  button: cva(
    cn(
      'group/btn inline-flex items-center justify-center gap-1.5 border whitespace-nowrap cursor-pointer transition-all duration-300 ease-in-out outline-none motion-reduce:transition-none',
      focusRing,
      controlWeights.action
    ),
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

          outlineNeutral:
            'bg-transparent hover:bg-ds-neutral active:bg-ds-neutral/40 border-ds-default text-ds-default',

          ghost: 'text-ds-default bg-transparent',
        },
        hoverFill: {
          primary: '',
          info: '',
          success: '',
          warning: '',
          destructive: '',
          neutral: '',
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
        {
          disabled: false,
          hoverFill: 'primary',
          className:
            'hover:bg-ds-primary-bold hover:text-ds-inverse hover:border-transparent active:bg-ds-primary-bold focus-visible:bg-ds-primary-bold focus-visible:text-ds-inverse focus-visible:border-transparent',
        },
        {
          disabled: false,
          hoverFill: 'info',
          className:
            'hover:bg-ds-info-bold hover:text-ds-inverse hover:border-transparent active:bg-ds-info-bold focus-visible:bg-ds-info-bold focus-visible:text-ds-inverse focus-visible:border-transparent',
        },
        {
          disabled: false,
          hoverFill: 'success',
          className:
            'hover:bg-ds-success-bold hover:text-ds-inverse hover:border-transparent active:bg-ds-success-bold focus-visible:bg-ds-success-bold focus-visible:text-ds-inverse focus-visible:border-transparent',
        },
        {
          disabled: false,
          hoverFill: 'warning',
          className:
            'hover:bg-ds-warning-bold hover:text-ds-warning-inverse hover:border-transparent active:bg-ds-warning-bold focus-visible:bg-ds-warning-bold focus-visible:text-ds-warning-inverse focus-visible:border-transparent',
        },
        {
          disabled: false,
          hoverFill: 'destructive',
          className:
            'hover:bg-ds-destructive-bold hover:text-ds-inverse hover:border-transparent active:bg-ds-destructive-bold focus-visible:bg-ds-destructive-bold focus-visible:text-ds-inverse focus-visible:border-transparent',
        },
        {
          disabled: false,
          hoverFill: 'neutral',
          className:
            'hover:bg-ds-neutral-bold hover:text-ds-inverse hover:border-transparent active:bg-ds-neutral-bold focus-visible:bg-ds-neutral-bold focus-visible:text-ds-inverse focus-visible:border-transparent',
        },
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
            'outlineNeutral',
          ],
          className: 'bg-transparent! border-ds-disabled text-ds-disabled',
        },

        {
          disabled: true,
          variant: 'ghost',
          className: 'bg-transparent! text-ds-disabled',
        },

        {
          variant: 'primary',
          className: 'not-disabled:text-ds-inverse',
        },

        {
          variant: ['success', 'info', 'destructive'],
          className: 'not-disabled:text-ds-inverse',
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
  icon: cva('transition-colors duration-300 motion-reduce:transition-none', {
    variants: {
      tone: {
        default: 'text-ds-default',
        subtle: 'text-ds-subtle',
        primary: 'text-ds-primary',
        info: 'text-ds-info',
        success: 'text-ds-success',
        warning: 'text-ds-warning',
        destructive: 'text-ds-destructive',
      },
      hoverFill: {
        primary: '',
        info: '',
        success: '',
        warning: '',
        destructive: '',
        neutral: '',
      },
    },
    compoundVariants: [
      {
        hoverFill: 'primary',
        className:
          'group-hover/btn:text-ds-inverse group-focus-visible/btn:text-ds-inverse',
      },
      {
        hoverFill: 'info',
        className:
          'group-hover/btn:text-ds-inverse group-focus-visible/btn:text-ds-inverse',
      },
      {
        hoverFill: 'success',
        className:
          'group-hover/btn:text-ds-inverse group-focus-visible/btn:text-ds-inverse',
      },
      {
        hoverFill: 'warning',
        className:
          'group-hover/btn:text-ds-warning-inverse group-focus-visible/btn:text-ds-warning-inverse',
      },
      {
        hoverFill: 'destructive',
        className:
          'group-hover/btn:text-ds-inverse group-focus-visible/btn:text-ds-inverse',
      },
      {
        hoverFill: 'neutral',
        className:
          'group-hover/btn:text-ds-inverse group-focus-visible/btn:text-ds-inverse',
      },
    ],
  }),
  hoverFillLabel:
    'underline-offset-4 decoration-from-font group-hover/btn:underline group-focus-visible/btn:underline',
  loadingWrapper:
    'absolute flex gap-space-sm items-center justify-center cursor-not-allowed',
  loadingSpinner:
    'w-4 h-4 rounded-full inline-block border-t-[2px] border-r-[2px] border-ds-default dark:border-ds-inverse border-r-transparent box-border animate-spin motion-reduce:animate-[spin_1.5s_linear_infinite]',
  contentWrapper: 'flex items-center justify-center',
  contentHidden: 'invisible',
  iconOnlyContent: 'px-0 min-w-[1lh]',
  contentReverse: 'flex-row-reverse',
  iconSpan: 'contents self-stretch',
}
