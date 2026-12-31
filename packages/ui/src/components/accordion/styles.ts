import { cva } from 'class-variance-authority'
import { indicatorTurn } from '@/components/_core/collapse'
import { cn } from '@/utils/tailwind'
import type { CollapsibleGroupDensity } from '@/contexts/collapsible-group/CollapsibleGroupContext'
import type { AccordionIconAlign, AccordionSize } from './types'

const LEADING_ALIGN: Record<AccordionIconAlign, string> = {
  start: 'h-lh self-start',
  center: 'self-center',
}

const toggleVariants = { true: '', false: '' }

const HOVER_FILL =
  '[&:where(:has([data-slot=trigger]:hover:not(:disabled)))]:bg-ds-neutral-subtle-hovered'

const HOVER_UNDERLINE =
  '[&:has([data-slot=trigger]:hover:not(:disabled))_[data-slot=title]]:underline [&:has([data-slot=trigger]:hover:not(:disabled))_[data-slot=title]]:underline-offset-2'

export const FILLED_SURFACE =
  'overflow-hidden bg-ds-elevation-surface-sunken transition-[background-color,box-shadow] duration-(--duration-ds-normal) motion-reduce:transition-none data-[state=open]:bg-ds-elevation-surface-raised data-[state=open]:shadow-ds-elevation-raised'

type BlockScale = Record<AccordionSize, string>
type DensityScale = Record<CollapsibleGroupDensity, string>

const BOXED_HEADER: BlockScale = {
  sm: 'py-space-sm',
  md: 'py-space-md',
  lg: 'py-space-lg',
}

const PLAIN_HEADER: BlockScale = {
  sm: 'py-2',
  md: 'py-space-sm',
  lg: 'py-4',
}

const BOXED_BODY: BlockScale = {
  sm: 'pt-2 pb-space-sm',
  md: 'pt-space-sm pb-space-md',
  lg: 'pt-space-md pb-space-lg',
}

const PLAIN_BODY: BlockScale = {
  sm: 'pb-2',
  md: 'pb-space-sm',
  lg: 'pb-4',
}

const BOXED_DENSITY_HEADER: DensityScale = {
  compact: 'py-space-xs',
  balanced: '',
  spacious: 'py-space-lg',
}

const PLAIN_DENSITY_HEADER: DensityScale = {
  compact: 'py-space-xs',
  balanced: '',
  spacious: 'py-space-md',
}

const BOXED_DENSITY_BODY: DensityScale = {
  compact: 'pt-0.5 pb-2',
  balanced: '',
  spacious: 'pt-space-sm pb-space-lg',
}

const PLAIN_DENSITY_BODY: DensityScale = {
  compact: 'pb-2',
  balanced: '',
  spacious: 'pb-space-md',
}

export const headerBlock = (
  size: AccordionSize,
  density: CollapsibleGroupDensity,
  boxed: boolean
) => {
  if (density !== 'balanced')
    return (boxed ? BOXED_DENSITY_HEADER : PLAIN_DENSITY_HEADER)[density]
  return (boxed ? BOXED_HEADER : PLAIN_HEADER)[size]
}

export const bodyBlock = (
  size: AccordionSize,
  density: CollapsibleGroupDensity,
  boxed: boolean
) => {
  if (density !== 'balanced')
    return (boxed ? BOXED_DENSITY_BODY : PLAIN_DENSITY_BODY)[density]
  return (boxed ? BOXED_BODY : PLAIN_BODY)[size]
}

export const accordionStyles = {
  root: cva('flex flex-col text-ds-default', {
    variants: {
      variant: {
        separated: 'gap-space-sm',
        filled: 'gap-space-sm',
        outline:
          'divide-y divide-ds-default overflow-hidden border border-ds-default',
        ghost: '',
      },
    },
    defaultVariants: { variant: 'outline' },
  }),
  item: cva('', {
    variants: {
      variant: {
        separated: 'overflow-hidden border border-ds-default',
        filled: FILLED_SURFACE,
        outline: '',
        ghost: 'border-b border-ds-default',
      },
    },
    defaultVariants: { variant: 'outline' },
  }),
}

export const disclosureStyles = {
  header: cva(
    [
      'group/header relative flex items-center',
      'transition-colors duration-(--duration-ds-fast) motion-reduce:transition-none',
      'has-[[data-slot=trigger]:focus-visible]:outline-2 has-[[data-slot=trigger]:focus-visible]:outline-solid has-[[data-slot=trigger]:focus-visible]:-outline-offset-2 has-[[data-slot=trigger]:focus-visible]:outline-(--border-color-ds-focused)',
      'data-disabled:cursor-not-allowed',
    ],
    {
      variants: {
        boxed: toggleVariants,
        hoverEffect: toggleVariants,
        size: {
          sm: 'gap-space-sm text-ds-label-md',
          md: 'gap-space-sm text-ds-label-lg',
          lg: 'gap-space-md text-ds-label-xl',
        },
      },
      compoundVariants: [
        { boxed: true, hoverEffect: true, className: HOVER_FILL },
        { boxed: false, hoverEffect: true, className: HOVER_UNDERLINE },
        { boxed: true, size: 'sm', className: 'px-space-sm' },
        { boxed: true, size: 'md', className: 'px-space-md' },
        { boxed: true, size: 'lg', className: 'px-space-lg' },
      ],
      defaultVariants: { boxed: true, hoverEffect: true, size: 'md' },
    }
  ),
  headerMain: cva('flex min-w-0 flex-1 flex-wrap items-center gap-y-space-xs', {
    variants: {
      size: {
        sm: 'gap-x-space-sm',
        md: 'gap-x-space-sm',
        lg: 'gap-x-space-md',
      },
    },
    defaultVariants: { size: 'md' },
  }),
  clipBleed: '-mx-1 -mt-2 px-1 pt-2',
  headerLead: 'flex min-w-0 grow basis-40',
  heading: 'flex min-w-0 flex-1',
  trigger: cva(
    [
      'group/trigger flex min-w-0 flex-1 cursor-pointer items-center text-start outline-none',
      'after:absolute after:inset-0 after:content-[""]',
      'disabled:cursor-not-allowed disabled:text-ds-disabled',
    ],
    {
      variants: {
        size: {
          sm: 'gap-space-sm',
          md: 'gap-space-sm',
          lg: 'gap-space-md',
        },
      },
      defaultVariants: { size: 'md' },
    }
  ),
  text: 'flex min-w-0 flex-1 flex-col gap-0.5',
  title: 'font-semibold wrap-break-word',
  description:
    'text-ds-body-sm font-normal wrap-break-word text-ds-subtle group-disabled/trigger:text-ds-disabled',
  icon: cva(
    'inline-flex shrink-0 items-center text-ds-subtle group-disabled/trigger:text-ds-disabled',
    {
      variants: {
        size: {
          sm: '[&_svg]:size-4',
          md: '[&_svg]:size-5',
          lg: '[&_svg]:size-5',
        },
        align: LEADING_ALIGN,
      },
      defaultVariants: { size: 'md', align: 'center' },
    }
  ),
  indicator: (
    size: AccordionSize,
    direction: 'down' | 'right' | 'plus' | null,
    expanded: boolean,
    align: AccordionIconAlign
  ) =>
    cn(
      'pointer-events-none inline-flex shrink-0 items-center justify-center text-ds-subtle group-data-disabled/header:text-ds-disabled [&_img]:object-contain',
      size === 'sm'
        ? '[&_img]:size-4 [&_svg]:size-4'
        : '[&_img]:size-5 [&_svg]:size-5',
      LEADING_ALIGN[align],
      direction && indicatorTurn({ direction, expanded })
    ),
  action: cva(
    'relative z-10 flex min-w-0 flex-wrap items-center gap-space-xs',
    {
      variants: {
        align: {
          start: 'min-h-lh self-start',
          center: 'self-center',
        },
      },
      defaultVariants: { align: 'center' },
    }
  ),
  inset: cva('rounded-md bg-ds-elevation-surface-sunken', {
    variants: {
      size: {
        sm: 'p-space-sm',
        md: 'p-space-md',
        lg: 'p-space-lg',
      },
    },
    defaultVariants: { size: 'md' },
  }),
  body: cva('', {
    variants: {
      boxed: toggleVariants,
      size: {
        sm: 'text-ds-body-sm',
        md: 'text-ds-body-md',
        lg: 'text-ds-body-lg',
      },
    },
    compoundVariants: [
      { boxed: true, size: 'sm', className: 'px-space-sm' },
      { boxed: true, size: 'md', className: 'px-space-md' },
      { boxed: true, size: 'lg', className: 'px-space-lg' },
    ],
    defaultVariants: { boxed: true, size: 'md' },
  }),
}
