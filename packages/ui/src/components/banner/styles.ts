import { cva } from 'class-variance-authority'
import {
  type ElementVariant,
  elementRadius,
  elementVariants,
} from '@/components/_core/element-config'
import { controlTextSizes } from '@/components/_core/sizes'
import { cn } from '@/utils/tailwind'

const selfAlign = {
  start: 'self-start',
  center: 'self-center',
}

const ICON_BUTTON =
  'min-h-6 min-w-6 shrink-0 border-transparent text-current! hover:bg-current/10 active:bg-current/15 focus-visible:outline-current [&_svg]:size-4'

const INVERSE_TEXT_VARIANTS: ElementVariant[] = [
  'primary',
  'success',
  'info',
  'destructive',
]

const SUBTLEST_DESCRIPTION_VARIANTS: ReadonlySet<ElementVariant> = new Set([
  'outlineLight',
])

const SOLID_DESCRIPTION_COLORS: Partial<Record<ElementVariant, string>> = {
  primary: 'text-ds-inverse',
  secondary: 'text-ds-inverse',
  success: 'text-ds-inverse',
  info: 'text-ds-inverse',
  warning: 'text-ds-warning-inverse',
  destructive: 'text-ds-inverse',
}

export const descriptionColor = (variant: ElementVariant) => {
  const solidColor = SOLID_DESCRIPTION_COLORS[variant]
  if (solidColor) return solidColor
  if (SUBTLEST_DESCRIPTION_VARIANTS.has(variant)) return 'text-ds-subtlest'
  return 'text-ds-subtle'
}

export const bannerStyles = {
  root: cva(cn('relative flex items-center gap-2 p-2.5', controlTextSizes.md), {
    variants: {
      variant: elementVariants,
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
  content: cva('flex min-w-0', {
    variants: {
      layout: {
        stacked: 'flex-col gap-0.5',
        inline: 'flex-row flex-wrap items-baseline gap-x-1.5 gap-y-0.5',
      },
      align: {
        start: 'flex-1',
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
  action: cva('flex shrink-0 gap-2', {
    variants: {
      align: selfAlign,
      direction: {
        horizontal: 'flex-row items-center',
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
  details: cva(
    '-mt-0.5 grid motion-safe:transition-[grid-template-rows,opacity] motion-safe:duration-(--duration-ds-normal) motion-safe:ease-(--ease-ds-standard)',
    {
      variants: {
        expanded: {
          true: 'grid-rows-[1fr] opacity-100',
          false: 'grid-rows-[0fr] opacity-0',
        },
      },
      defaultVariants: { expanded: true },
    }
  ),
  detailsClip: 'min-h-0 overflow-hidden',
  detailsBody: cva('flex flex-col gap-0.5', {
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
