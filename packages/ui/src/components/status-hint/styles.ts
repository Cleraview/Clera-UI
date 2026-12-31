import { cva } from 'class-variance-authority'
import { focusRing } from '@/components/_core/focus'
import { tintIconColors, tintSurfaces } from '@/components/_core/tints'
import { cn } from '@/utils/tailwind'
import type {
  StatusHintAppearance,
  StatusHintSize,
  StatusHintVariant,
} from './types'

const surfaces: Record<StatusHintVariant, string> = {
  ...tintSurfaces,
  neutral: 'bg-ds-neutral',
}

const surfaceStates: Record<StatusHintVariant, string> = {
  primary: 'hover:bg-ds-primary-hovered active:bg-ds-primary-pressed',
  success: 'hover:bg-ds-success-hovered active:bg-ds-success-pressed',
  info: 'hover:bg-ds-info-hovered active:bg-ds-info-pressed',
  warning: 'hover:bg-ds-warning-hovered active:bg-ds-warning-pressed',
  destructive:
    'hover:bg-ds-destructive-hovered active:bg-ds-destructive-pressed',
  neutral: 'hover:bg-ds-neutral-hovered active:bg-ds-neutral-pressed',
}

const PLAIN_STATES =
  'hover:bg-ds-neutral-subtle-hovered active:bg-ds-neutral-subtle-pressed'

const INTERACTIVE = cn(
  'cursor-pointer motion-safe:transition-colors motion-safe:duration-(--duration-ds-fast)',
  focusRing
)

const base = cva(
  'inline-flex max-w-full items-start rounded-md text-start align-middle text-ds-default',
  {
    variants: {
      size: {
        sm: 'min-h-6 gap-1 px-2 py-1 text-ds-body-sm',
        md: 'min-h-7 gap-1.5 px-2.5 py-1 text-ds-body-md',
      },
      appearance: {
        tinted: '',
        plain: 'px-1',
      },
    },
  }
)

interface RootStyleOptions {
  variant: StatusHintVariant
  appearance: StatusHintAppearance
  size: StatusHintSize
  isInteractive: boolean
}

export const statusHintStyles = {
  root: ({ variant, appearance, size, isInteractive }: RootStyleOptions) => {
    const isTinted = appearance === 'tinted'
    return cn(
      base({ size, appearance }),
      isTinted && surfaces[variant],
      isInteractive && INTERACTIVE,
      isInteractive && (isTinted ? surfaceStates[variant] : PLAIN_STATES)
    )
  },
  icon: cva('flex h-[1lh] shrink-0 items-center', {
    variants: {
      variant: { ...tintIconColors, neutral: 'text-ds-subtle' },
      size: {
        sm: 'text-sm leading-4',
        md: 'text-base leading-5',
      },
    },
  }),
  text: 'flex min-w-0 flex-wrap gap-x-1.5',
  label: 'min-w-0 font-semibold wrap-break-word',
  description: cva('min-w-0 font-normal wrap-break-word', {
    variants: {
      appearance: {
        tinted: '',
        plain: 'text-ds-subtle',
      },
    },
  }),
  indicator: cva(
    'flex h-[1lh] shrink-0 items-center motion-safe:transition-transform motion-safe:duration-(--duration-ds-fast)',
    {
      variants: {
        isOpen: {
          true: 'rotate-180',
          false: '',
        },
      },
    }
  ),
  popover: cva('p-4', {
    variants: {
      size: {
        sm: 'w-60',
        md: 'w-80',
        lg: 'w-96',
      },
    },
  }),
  title: 'mb-1 text-ds-label-md font-semibold',
  content: 'wrap-break-word',
}
