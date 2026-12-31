import { cva } from 'class-variance-authority'
import { collapseClip, collapseRegion } from '@/components/_core/collapse'
import { controlTextSizes } from '@/components/_core/sizes'
import { cn } from '@/utils/tailwind'

const selfAlign = {
  start: 'self-start',
  center: 'self-center',
}

const ICON_BUTTON =
  'min-h-6 min-w-6 shrink-0 border-transparent text-current hover:bg-current/10 active:bg-current/15 focus-visible:outline-current [&_svg]:size-4'

export const messageStyles = {
  root: cva(cn('relative flex items-center', controlTextSizes.md), {
    variants: {
      align: {
        start: '',
        center: 'justify-center',
      },
    },
    defaultVariants: { align: 'start' },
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
