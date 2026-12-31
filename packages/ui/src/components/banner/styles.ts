import { cva } from 'class-variance-authority'
import {
  type ElementVariant,
  elementRadius,
  elementVariants,
} from '@/components/_core/element-config'
import { collapseClip, collapseRegion } from '@/components/_core/collapse'
import { controlTextSizes } from '@/components/_core/sizes'
import { cn } from '@/utils/tailwind'
import type { BannerSubtleVariant, BannerVariant } from './types'

const selfAlign = {
  start: 'self-start',
  center: 'self-center',
}

const ICON_BUTTON =
  'min-h-6 min-w-6 shrink-0 border-transparent text-current hover:bg-current/10 active:bg-current/15 focus-visible:outline-current [&_svg]:size-4'

const SUBTLE_SURFACE = 'gap-3 p-4 text-ds-default'

const SOFT_PRIMARY =
  'bg-[color-mix(in_oklab,var(--background-color-ds-primary)_65%,var(--background-color-ds-elevation-surface))]'

const subtleVariants: Record<BannerSubtleVariant, string> = {
  subtlePrimary: cn(SUBTLE_SURFACE, SOFT_PRIMARY),
  subtleSuccess: cn(SUBTLE_SURFACE, 'bg-ds-success'),
  subtleInfo: cn(SUBTLE_SURFACE, 'bg-ds-info'),
  subtleWarning: cn(SUBTLE_SURFACE, 'bg-ds-warning'),
  subtleDestructive: cn(SUBTLE_SURFACE, 'bg-ds-destructive'),
}

const SUBTLE_ICON_COLORS: Partial<Record<BannerVariant, string>> = {
  subtlePrimary: 'text-(--fill-ds-icon-brand)',
  subtleSuccess: 'text-(--fill-ds-icon-success)',
  subtleInfo: 'text-(--fill-ds-icon-info)',
  subtleWarning: 'text-(--fill-ds-icon-warning)',
  subtleDestructive: 'text-(--fill-ds-icon-destructive)',
} satisfies Record<BannerSubtleVariant, string>

export const iconColor = (variant: BannerVariant) => SUBTLE_ICON_COLORS[variant]

const INVERSE_TEXT_VARIANTS: ElementVariant[] = [
  'primary',
  'success',
  'info',
  'destructive',
]

const SUBTLEST_DESCRIPTION_VARIANTS: ReadonlySet<BannerVariant> = new Set([
  'outlineLight',
])

const DESCRIPTION_COLORS: Partial<Record<BannerVariant, string>> = {
  primary: 'text-ds-inverse',
  secondary: 'text-ds-inverse',
  success: 'text-ds-inverse',
  info: 'text-ds-inverse',
  warning: 'text-ds-warning-inverse',
  destructive: 'text-ds-inverse',
  subtlePrimary: 'text-ds-default',
  subtleSuccess: 'text-ds-default',
  subtleInfo: 'text-ds-default',
  subtleWarning: 'text-ds-default',
  subtleDestructive: 'text-ds-default',
}

export const descriptionColor = (variant: BannerVariant) => {
  const ownColor = DESCRIPTION_COLORS[variant]
  if (ownColor) return ownColor
  if (SUBTLEST_DESCRIPTION_VARIANTS.has(variant)) return 'text-ds-subtlest'
  return 'text-ds-subtle'
}

export const bannerStyles = {
  root: cva(cn('relative flex items-center gap-2 p-2.5', controlTextSizes.md), {
    variants: {
      variant: { ...elementVariants, ...subtleVariants },
      rounded: elementRadius,
      fullWidth: {
        true: 'w-full',
        false: 'min-w-64',
      },
      align: {
        start: '',
        center: 'justify-center',
      },
    },
    defaultVariants: {
      variant: 'primary',
      rounded: 'md',
      fullWidth: false,
      align: 'start',
    },
    compoundVariants: [
      {
        variant: INVERSE_TEXT_VARIANTS,
        className: 'text-ds-inverse',
      },
    ],
  }),
  icon: cva('flex min-h-[1lh] shrink-0 items-center text-lg leading-5', {
    variants: { align: selfAlign },
    defaultVariants: { align: 'center' },
  }),
  main: cva('flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1.5', {
    variants: {
      align: {
        start: 'flex-1',
        center: 'flex-initial justify-center',
      },
    },
    defaultVariants: { align: 'start' },
  }),
  content: cva('flex min-w-0', {
    variants: {
      layout: {
        stacked: 'flex-col gap-0.5',
        inline: 'flex-row flex-wrap items-baseline gap-x-1.5 gap-y-0.5',
      },
      align: {
        start: 'grow basis-40',
        center: 'flex-initial justify-center text-center',
      },
    },
    defaultVariants: { layout: 'stacked', align: 'start' },
  }),
  title: cva('font-semibold', {
    variants: {
      truncate: {
        true: 'truncate',
        false: 'wrap-break-word',
      },
    },
    defaultVariants: { truncate: false },
  }),
  description: 'font-normal wrap-break-word',
  action: cva('flex min-w-0 gap-2', {
    variants: {
      align: selfAlign,
      direction: {
        horizontal: 'flex-row flex-wrap items-center',
        vertical: 'flex-col items-stretch',
      },
    },
    defaultVariants: { align: 'center', direction: 'horizontal' },
  }),
  actionBottom: cva('mt-1.5 flex gap-2', {
    variants: {
      direction: {
        horizontal: 'flex-row flex-wrap items-center',
        vertical: 'flex-col items-start',
      },
    },
    defaultVariants: { direction: 'horizontal' },
  }),
  foldRegion: (expanded: boolean) =>
    cn('-mt-0.5', collapseRegion({ expanded })),
  foldClip: collapseClip,
  details: cva('flex flex-col gap-0.5', {
    variants: {
      spacing: {
        tight: 'pt-0.5',
        loose: 'pt-2',
      },
    },
    defaultVariants: { spacing: 'tight' },
  }),
  toggle: cva(
    cn(
      ICON_BUTTON,
      '[&_svg]:motion-safe:transition-transform [&_svg]:motion-safe:duration-(--duration-ds-fast)'
    ),
    {
      variants: {
        align: selfAlign,
        expanded: {
          true: '[&_svg]:rotate-180',
          false: '',
        },
      },
      defaultVariants: { align: 'center', expanded: true },
    }
  ),
  close: cva(ICON_BUTTON, {
    variants: { align: selfAlign },
    defaultVariants: { align: 'center' },
  }),
}
