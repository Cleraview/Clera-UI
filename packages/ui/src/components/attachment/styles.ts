import { cva } from 'class-variance-authority'
import { cn } from '@/utils/tailwind/tailwind'
import { elementPaddings } from '../_core/element-config'

type Radius = 'none' | 'sm' | 'md' | 'lg' | 'full'
type MediaShape = 'row' | 'cardVertical' | 'cardHorizontal'

const MEDIA_RADIUS: Record<MediaShape, Record<Radius, string>> = {
  row: {
    none: 'rounded-none',
    sm: 'rounded-sm',
    md: 'rounded-md',
    lg: 'rounded-lg',
    full: 'rounded-full',
  },
  cardVertical: {
    none: 'rounded-none',
    sm: 'rounded-t-[calc(var(--radius-sm)-1px)] rounded-b-none',
    md: 'rounded-t-[calc(var(--radius-md)-1px)] rounded-b-none',
    lg: 'rounded-t-[calc(var(--radius-lg)-1px)] rounded-b-none',
    full: 'rounded-t-[calc(var(--radius-lg)-1px)] rounded-b-none',
  },
  cardHorizontal: {
    none: 'rounded-none',
    sm: 'rounded-l-[calc(var(--radius-sm)-1px)] rounded-r-none',
    md: 'rounded-l-[calc(var(--radius-md)-1px)] rounded-r-none',
    lg: 'rounded-l-[calc(var(--radius-lg)-1px)] rounded-r-none',
    full: 'rounded-l-[calc(var(--radius-lg)-1px)] rounded-r-none',
  },
}

const SHAPE_KEYS: Record<
  MediaShape,
  { layout: 'row' | 'card'; orientation?: 'vertical' | 'horizontal' }
> = {
  row: { layout: 'row' },
  cardVertical: { layout: 'card', orientation: 'vertical' },
  cardHorizontal: { layout: 'card', orientation: 'horizontal' },
}

const mediaRadius = () =>
  (Object.keys(MEDIA_RADIUS) as MediaShape[]).flatMap(shape =>
    (Object.keys(MEDIA_RADIUS[shape]) as Radius[]).map(radius => ({
      ...SHAPE_KEYS[shape],
      radius,
      className: MEDIA_RADIUS[shape][radius],
    }))
  )

const radiusVariant = {
  none: '',
  sm: '',
  md: '',
  lg: '',
  full: '',
}

const sizeVariant = { sm: '', md: '', lg: '' }
const orientationVariant = { vertical: '', horizontal: '' }

export const styles = {
  root: cva(
    'relative flex border bg-ds-elevation-surface text-left transition-colors',
    {
      variants: {
        rounded: {
          none: 'rounded-none',
          sm: 'rounded-sm',
          md: 'rounded-md',
          lg: 'rounded-lg',
        },
        layout: {
          row: 'w-full items-center',
          card: '',
        },
        orientation: orientationVariant,
        size: sizeVariant,
        error: {
          true: 'border-ds-destructive',
          false: 'border-ds-default',
        },
      },
      compoundVariants: [
        {
          layout: 'row',
          size: 'sm',
          className: cn(elementPaddings.xs, 'gap-2'),
        },
        {
          layout: 'row',
          size: 'md',
          className: cn(elementPaddings.sm, 'gap-2.5'),
        },
        {
          layout: 'row',
          size: 'lg',
          className: cn(elementPaddings.md, 'gap-3'),
        },
        { layout: 'card', orientation: 'vertical', className: 'flex-col' },
        {
          layout: 'card',
          orientation: 'horizontal',
          className: 'flex-row items-stretch',
        },
        {
          layout: 'card',
          orientation: 'vertical',
          size: 'sm',
          className: 'w-32',
        },
        {
          layout: 'card',
          orientation: 'vertical',
          size: 'md',
          className: 'w-40',
        },
        {
          layout: 'card',
          orientation: 'vertical',
          size: 'lg',
          className: 'w-52',
        },
        {
          layout: 'card',
          orientation: 'horizontal',
          size: 'sm',
          className: 'w-56',
        },
        {
          layout: 'card',
          orientation: 'horizontal',
          size: 'md',
          className: 'w-64',
        },
        {
          layout: 'card',
          orientation: 'horizontal',
          size: 'lg',
          className: 'w-72',
        },
      ],
      defaultVariants: {
        layout: 'row',
        orientation: 'vertical',
        rounded: 'lg',
        size: 'md',
        error: false,
      },
    }
  ),
  media: cva('relative shrink-0', {
    variants: {
      layout: {
        row: '',
        card: '',
      },
      orientation: orientationVariant,
      size: sizeVariant,
      fluid: { true: '', false: '' },
      radius: radiusVariant,
      error: {
        true: 'text-ds-destructive',
        false: 'text-ds-subtle',
      },
    },
    compoundVariants: [
      ...mediaRadius(),
      { layout: 'row', size: 'sm', className: 'size-8 text-base' },
      { layout: 'row', size: 'md', className: 'size-10 text-lg' },
      { layout: 'row', size: 'lg', className: 'size-12 text-xl' },
      {
        layout: 'card',
        orientation: 'vertical',
        className: 'aspect-[4/3] w-full',
      },
      {
        layout: 'card',
        orientation: 'horizontal',
        fluid: false,
        className: 'self-stretch',
      },
      { layout: 'card', fluid: true, className: '@container' },
      {
        layout: 'card',
        orientation: 'horizontal',
        fluid: true,
        className: 'aspect-square w-[32%] self-start',
      },
      {
        layout: 'card',
        orientation: 'vertical',
        size: 'sm',
        fluid: false,
        className: 'text-2xl',
      },
      {
        layout: 'card',
        orientation: 'vertical',
        size: 'md',
        fluid: false,
        className: 'text-3xl',
      },
      {
        layout: 'card',
        orientation: 'vertical',
        size: 'lg',
        fluid: false,
        className: 'text-4xl',
      },
      {
        layout: 'card',
        orientation: 'horizontal',
        size: 'sm',
        fluid: false,
        className: 'w-12 min-h-12 text-lg',
      },
      {
        layout: 'card',
        orientation: 'horizontal',
        size: 'md',
        fluid: false,
        className: 'w-16 min-h-16 text-xl',
      },
      {
        layout: 'card',
        orientation: 'horizontal',
        size: 'lg',
        fluid: false,
        className: 'w-20 min-h-20 text-2xl',
      },
    ],
    defaultVariants: {
      layout: 'row',
      orientation: 'vertical',
      size: 'md',
      radius: 'lg',
      error: false,
      fluid: false,
    },
  }),
  mediaInner: cva(
    'relative flex size-full items-center justify-center overflow-hidden bg-ds-neutral',
    {
      variants: {
        layout: {
          row: '',
          card: '',
        },
        orientation: orientationVariant,
        radius: radiusVariant,
        fluid: { true: '', false: '' },
      },
      compoundVariants: [
        ...mediaRadius(),
        {
          layout: 'card',
          fluid: true,
          className: 'text-[clamp(1rem,28cqi,2.5rem)]',
        },
      ],
      defaultVariants: {
        layout: 'row',
        orientation: 'vertical',
        radius: 'lg',
        fluid: false,
      },
    }
  ),
  preview: 'absolute inset-0 size-full object-cover',
  previewBusy: 'opacity-50',
  spinnerWrap: 'relative flex items-center justify-center',
  spinner: cva(
    'inline-block rounded-full border-2 border-(--background-color-ds-primary-bold) border-r-transparent animate-spin motion-reduce:animate-[spin_1.5s_linear_infinite]',
    {
      variants: {
        layout: {
          row: '',
          card: '',
        },
        orientation: orientationVariant,
        size: sizeVariant,
        fluid: { true: '', false: '' },
      },
      compoundVariants: [
        {
          layout: 'card',
          fluid: true,
          className: 'size-[clamp(1rem,22cqi,2.25rem)]',
        },
        { layout: 'row', size: 'sm', className: 'size-4' },
        { layout: 'row', size: 'md', className: 'size-5' },
        { layout: 'row', size: 'lg', className: 'size-6' },
        {
          layout: 'card',
          orientation: 'vertical',
          size: 'sm',
          fluid: false,
          className: 'size-6',
        },
        {
          layout: 'card',
          orientation: 'vertical',
          size: 'md',
          fluid: false,
          className: 'size-7',
        },
        {
          layout: 'card',
          orientation: 'vertical',
          size: 'lg',
          fluid: false,
          className: 'size-9',
        },
        {
          layout: 'card',
          orientation: 'horizontal',
          size: 'sm',
          fluid: false,
          className: 'size-5',
        },
        {
          layout: 'card',
          orientation: 'horizontal',
          size: 'md',
          fluid: false,
          className: 'size-6',
        },
        {
          layout: 'card',
          orientation: 'horizontal',
          size: 'lg',
          fluid: false,
          className: 'size-7',
        },
      ],
      defaultVariants: {
        layout: 'row',
        orientation: 'vertical',
        size: 'md',
        fluid: false,
      },
    }
  ),
  ring: 'pointer-events-none absolute inset-0 size-full overflow-visible fill-none',
  cardRing: '-inset-px size-[calc(100%+2px)]',
  ringTrack: 'stroke-(--border-color-ds-default) [stroke-width:2]',
  ringValue:
    'stroke-(--background-color-ds-primary-bold) [stroke-width:2] [stroke-linecap:round] transition-[stroke-dasharray] duration-300 ease-out',
  body: 'flex min-w-0 flex-1 flex-col gap-space-xs',
  cardBody: 'flex min-w-0 flex-col gap-0.5 px-space-sm pt-space-xs pb-space-sm',
  cardBodyFluid: 'self-stretch overflow-hidden [contain:size]',
  cardBodyHorizontal:
    'flex min-w-0 flex-1 flex-col justify-center gap-0.5 px-space-sm py-space-xs',
  cardActionsHorizontal: 'flex shrink-0 items-center gap-1 pr-space-xs',
  name: cva('truncate font-medium text-ds-default', {
    variants: {
      size: {
        sm: 'text-label-xs',
        md: 'text-label-sm',
        lg: 'text-label-md',
      },
    },
    defaultVariants: { size: 'md' },
  }),
  link: 'hover:underline underline-offset-4',
  meta: cva(
    'flex min-w-0 items-center gap-space-xs overflow-hidden whitespace-nowrap text-ds-subtle [&>*]:shrink-0 [&>*:last-child]:shrink',
    {
      variants: {
        size: {
          sm: 'text-label-xxs',
          md: 'text-label-xs',
          lg: 'text-label-sm',
        },
      },
      defaultVariants: { size: 'md' },
    }
  ),
  success: 'inline-flex min-w-0 items-center gap-1 text-ds-success',
  successIcon: 'shrink-0',
  successText: 'truncate',
  error: cva('text-ds-destructive', {
    variants: {
      size: {
        sm: 'text-label-xxs',
        md: 'text-label-xs',
        lg: 'text-label-sm',
      },
    },
    defaultVariants: { size: 'md' },
  }),
  errorTruncate: 'truncate',
  actions: 'flex shrink-0 items-center gap-1',
  cardActions: 'absolute right-1.5 top-1.5 flex items-center gap-1',
  action: cva(
    'inline-flex cursor-pointer items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-color-ds-focused) disabled:cursor-not-allowed disabled:opacity-50',
    {
      variants: {
        layout: {
          row: 'size-6 text-sm text-ds-subtle hover:bg-ds-neutral-subtle-hovered hover:text-ds-default',
          card: 'size-5 text-[11px] bg-ds-elevation-surface text-ds-default shadow-sm hover:bg-ds-elevation-surface-hovered',
        },
      },
      defaultVariants: {
        layout: 'row',
      },
    }
  ),
  group: cva('group/attachments relative w-full', {
    variants: {
      orientation: {
        horizontal: '',
        vertical: 'flex max-h-full min-h-0 flex-col',
      },
    },
    defaultVariants: { orientation: 'horizontal' },
  }),
  viewport: cva('w-full', {
    variants: {
      orientation: {
        horizontal: '',
        vertical: 'flex min-h-0 flex-col',
      },
    },
    defaultVariants: { orientation: 'horizontal' },
  }),
  scroller: cva(
    'relative flex gap-space-sm p-0.5 scroll-p-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
    {
      variants: {
        orientation: {
          horizontal: 'overflow-y-hidden',
          vertical: 'min-h-0 flex-col overflow-x-hidden',
        },
        navigation: {
          scroll: '',
          buttons: '',
        },
      },
      compoundVariants: [
        {
          orientation: 'horizontal',
          navigation: 'scroll',
          className:
            'snap-x snap-proximity overflow-x-auto overscroll-x-contain',
        },
        {
          orientation: 'vertical',
          navigation: 'scroll',
          className:
            'snap-y snap-proximity overflow-y-auto overscroll-y-contain',
        },
        {
          orientation: 'horizontal',
          navigation: 'buttons',
          className: 'overflow-x-hidden',
        },
        {
          orientation: 'vertical',
          navigation: 'buttons',
          className: 'overflow-y-hidden',
        },
      ],
      defaultVariants: {
        orientation: 'horizontal',
        navigation: 'scroll',
      },
    }
  ),
  groupItem: cva('shrink-0 snap-center', {
    variants: {
      fluid: {
        true: 'w-[calc((100%_-_var(--attachment-gaps)_*_var(--spacing-space-sm))_/_var(--attachment-per-view))] [&>*]:w-full!',
        false: '',
      },
      orientation: {
        horizontal: '[&>[data-layout=row]]:w-64',
        vertical: 'w-full',
      },
    },
    defaultVariants: {
      orientation: 'horizontal',
      fluid: false,
    },
  }),
  nav: cva(
    'absolute z-10 inline-flex size-8 cursor-pointer items-center justify-center rounded-full border border-ds-default bg-ds-elevation-surface text-ds-default opacity-0 shadow-md transition-opacity group-hover/attachments:opacity-100 group-focus-within/attachments:opacity-100 [@media(hover:none)]:opacity-100 hover:bg-ds-elevation-surface-hovered focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-color-ds-focused)',
    {
      variants: {
        side: {
          start: '',
          end: '',
        },
        orientation: {
          horizontal: 'top-1/2 -translate-y-1/2',
          vertical: 'left-[var(--attachment-nav-center,50%)] -translate-x-1/2',
        },
      },
      compoundVariants: [
        { side: 'start', orientation: 'horizontal', className: 'left-1' },
        { side: 'end', orientation: 'horizontal', className: 'right-1' },
        { side: 'start', orientation: 'vertical', className: 'top-1' },
        { side: 'end', orientation: 'vertical', className: 'bottom-1' },
      ],
    }
  ),
}

export default styles
