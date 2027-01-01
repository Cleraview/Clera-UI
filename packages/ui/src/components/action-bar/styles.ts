import { cva } from 'class-variance-authority'

export const actionBarStyles = {
  position: cva('@container flex', {
    variants: {
      placement: {
        floating:
          'pointer-events-none fixed inset-x-0 bottom-0 z-40 justify-center p-4 pb-[max(1rem,env(safe-area-inset-bottom))]',
        container:
          'pointer-events-none absolute inset-x-0 bottom-0 z-10 justify-center p-4',
        inline: 'w-full',
      },
    },
  }),
  root: cva(
    [
      'pointer-events-auto max-w-full flex-wrap @max-xl:w-full',
      '[--ds-motion-y:1rem] data-[state=entering]:animate-ds-slide-in data-[state=exiting]:animate-ds-slide-out',
      'data-[state=exiting]:pointer-events-none motion-reduce:animate-none',
    ],
    {
      variants: {
        variant: {
          surface: '',
          inverse:
            'border-transparent bg-ds-neutral-bold text-ds-inverse [--border-color-ds-focused:currentColor]',
        },
      },
    }
  ),
  selection: 'flex items-center gap-1 @max-xl:grow-[999]',
  count:
    'px-2 text-ds-label-md font-semibold whitespace-nowrap tabular-nums @max-xl:mr-auto',
  actions:
    'flex flex-wrap items-center gap-1 @max-xl:grow @max-xl:justify-between',
  item: cva(
    [
      'relative @max-xl:h-11 @max-xl:min-w-11',
      'aria-disabled:cursor-not-allowed aria-disabled:bg-transparent aria-disabled:hover:bg-transparent',
    ],
    {
      variants: {
        variant: { surface: '', inverse: '' },
        tone: { default: '', destructive: '', accent: '' },
        isLoading: { true: '', false: '' },
      },
      compoundVariants: [
        {
          variant: 'surface',
          tone: 'destructive',
          className:
            'text-ds-destructive hover:bg-ds-destructive hover:text-ds-destructive',
        },
        {
          variant: 'surface',
          tone: 'accent',
          className: 'text-ds-selected hover:text-ds-selected',
        },
        {
          variant: 'inverse',
          className:
            'text-ds-inverse hover:bg-ds-neutral-bold-hovered hover:text-ds-inverse aria-expanded:bg-ds-neutral-bold-hovered aria-expanded:text-ds-inverse disabled:text-ds-inverse/50',
        },
        {
          variant: 'inverse',
          tone: 'destructive',
          className:
            'text-(--background-color-ds-destructive-pressed) hover:text-(--background-color-ds-destructive-pressed)',
        },
        {
          variant: 'inverse',
          tone: 'accent',
          className:
            'text-(--background-color-ds-selected-hovered) hover:text-(--background-color-ds-selected-hovered)',
        },
        {
          variant: 'surface',
          isLoading: false,
          className:
            'aria-disabled:text-ds-disabled aria-disabled:hover:text-ds-disabled',
        },
        {
          variant: 'inverse',
          isLoading: false,
          className:
            'aria-disabled:text-ds-inverse/50 aria-disabled:hover:text-ds-inverse/50',
        },
      ],
    }
  ),
  icon: 'inline-flex shrink-0',
  label: cva('', {
    variants: {
      visibility: {
        always: '',
        whenWide: '@max-xl:sr-only',
        never: 'sr-only',
      },
    },
  }),
  spinner:
    'size-4 animate-spin rounded-full border-2 border-current border-r-transparent motion-reduce:animate-[spin_1.5s_linear_infinite]',
  separator: cva('', {
    variants: {
      variant: { surface: '', inverse: 'bg-current opacity-30' },
    },
  }),
}
