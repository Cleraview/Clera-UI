import { cva } from 'class-variance-authority'
import { controlClass } from '@/components/_core/sizes'

export const AVATAR_COLORS = [
  'blue',
  'green',
  'lime',
  'magenta',
  'orange',
  'red',
  'teal',
  'violet',
  'yellow',
  'gray',
] as const

const colors = {
  blue: 'bg-ds-accent-blue-subtler text-ds-accent-blue-bolder',
  green: 'bg-ds-accent-green-subtler text-ds-accent-green-bolder',
  lime: 'bg-ds-accent-lime-subtler text-ds-accent-lime-bolder',
  magenta: 'bg-ds-accent-magenta-subtler text-ds-accent-magenta-bolder',
  orange: 'bg-ds-accent-orange-subtler text-ds-accent-orange-bolder',
  red: 'bg-ds-accent-red-subtler text-ds-accent-red-bolder',
  teal: 'bg-ds-accent-teal-subtler text-ds-accent-teal-bolder',
  violet: 'bg-ds-accent-violet-subtler text-ds-accent-violet-bolder',
  yellow: 'bg-ds-accent-yellow-subtler text-ds-accent-yellow-bolder',
  gray: 'bg-ds-accent-gray-subtler text-ds-accent-gray-bolder',
}

const ring = 'shadow-[0_0_0_2px_var(--background-color-ds-elevation-surface)]'

export const styles = {
  root: cva(
    'relative inline-flex shrink-0 select-none items-center justify-center align-middle font-semibold',
    {
      variants: {
        size: {
          xs: controlClass('xs', 'square', 'text'),
          sm: controlClass('sm', 'square', 'text'),
          md: controlClass('md', 'square', 'text'),
          lg: controlClass('lg', 'square', 'text'),
          xl: controlClass('xl', 'square', 'text'),
        },
        shape: {
          circle: 'rounded-full',
          square: 'rounded-md',
        },
        color: colors,
        grouped: {
          true: ring,
          false: '',
        },
      },
      compoundVariants: [
        { shape: 'square', size: ['xs', 'sm'], className: 'rounded-sm' },
        { shape: 'square', size: 'xl', className: 'rounded-lg' },
      ],
      defaultVariants: {
        size: 'md',
        shape: 'circle',
        color: 'gray',
        grouped: false,
      },
    }
  ),
  image: 'absolute inset-0 size-full rounded-[inherit] object-cover',
  icon: cva('', {
    variants: {
      size: {
        xs: 'size-3',
        sm: 'size-3.5',
        md: 'size-4',
        lg: 'size-5',
        xl: 'size-7',
      },
    },
    defaultVariants: { size: 'md' },
  }),
  placement: cva('absolute', {
    variants: {
      placement: {
        'bottom-right': 'right-0 bottom-0',
        'bottom-left': 'left-0 bottom-0',
        'top-right': 'right-0 top-0',
        'top-left': 'left-0 top-0',
      },
    },
    defaultVariants: { placement: 'bottom-right' },
  }),
  status: cva(`rounded-full ${ring}`, {
    variants: {
      status: {
        online: 'bg-ds-success-bold',
        away: 'bg-ds-warning-bold',
        busy: 'bg-ds-destructive-bold',
        offline: 'bg-ds-accent-gray-subtle',
      },
      size: {
        xs: 'size-1.5',
        sm: 'size-1.5',
        md: 'size-2',
        lg: 'size-2.5',
        xl: 'size-3.5',
      },
    },
  }),
  badge: cva(
    `inline-flex items-center justify-center overflow-hidden rounded-full bg-ds-elevation-surface text-ds-default ${ring} [&>svg]:size-full`,
    {
      variants: {
        size: {
          xs: 'size-2.5 p-px',
          sm: 'size-3 p-px',
          md: 'size-3.5 p-0.5',
          lg: 'size-4 p-0.5',
          xl: 'size-5 p-0.5',
        },
      },
      defaultVariants: { size: 'md' },
    }
  ),
  group: cva('flex items-center', {
    variants: {
      size: {
        xs: '-space-x-1',
        sm: '-space-x-1.5',
        md: '-space-x-2',
        lg: '-space-x-2.5',
        xl: '-space-x-3.5',
      },
    },
    defaultVariants: { size: 'md' },
  }),
  overflow: 'bg-ds-neutral text-ds-subtle',
}

export default styles
