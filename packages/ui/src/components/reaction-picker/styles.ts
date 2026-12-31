import { cva } from 'class-variance-authority'

export const REACTION_PICKER_SIZES = ['sm', 'md', 'lg'] as const
export const REACTION_PICKER_ANIMATIONS = ['pop', 'none'] as const
export const REACTION_PICKER_HOVER_EFFECTS = ['lift', 'none'] as const

export const reactionPickerVariants = cva(
  'group/picker flex items-center gap-0.5',
  {
    variants: {
      size: {
        sm: 'p-0.5',
        md: 'p-1',
        lg: 'p-1.5',
      },
      animation: {
        pop: '',
        none: 'animate-none!',
      },
    },
    defaultVariants: { size: 'md', animation: 'pop' },
  }
)

export const reactionOptionVariants = cva(
  'inline-flex cursor-pointer items-center justify-center rounded-full leading-none outline-none focus-visible:outline-2 focus-visible:outline-(--border-color-ds-focused) motion-reduce:animate-none! motion-reduce:transition-none',
  {
    variants: {
      size: {
        sm: 'size-7 text-ds-body-lg',
        md: 'size-8 text-ds-heading-lg',
        lg: 'size-11 text-ds-heading-2xl',
      },
      selected: {
        true: 'bg-ds-selected',
        false: '',
      },
      hoverEffect: {
        lift: 'transition-[scale,translate] duration-(--duration-ds-fast) ease-(--ease-ds-spring) hover:-translate-y-1 hover:scale-125 focus-visible:-translate-y-1 focus-visible:scale-125 motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100 motion-reduce:focus-visible:translate-y-0 motion-reduce:focus-visible:scale-100',
        none: '',
      },
      animation: {
        pop: 'group-data-[state=open]/picker:animate-ds-pop-in',
        none: '',
      },
    },
    defaultVariants: {
      size: 'md',
      selected: false,
      hoverEffect: 'lift',
      animation: 'pop',
    },
  }
)

export const reactionEmojiVariants = cva(
  'pointer-events-none inline-flex items-center justify-center select-none [&>img]:size-full [&>img]:object-contain [&>svg]:size-full [&>video]:size-full [&>video]:object-contain',
  {
    variants: {
      size: {
        sm: 'size-5',
        md: 'size-6',
        lg: 'size-8',
      },
    },
    defaultVariants: { size: 'md' },
  }
)
