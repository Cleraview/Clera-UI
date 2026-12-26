import { cva } from 'class-variance-authority'

export const styles = {
  root: cva(
    'pointer-events-none fixed top-1/2 z-30 -translate-y-1/2 select-none',
    {
      variants: {
        side: {
          left: 'left-space-md',
          right: 'right-space-md',
        },
      },
      defaultVariants: { side: 'left' },
    }
  ),
  track: 'relative rounded-full bg-ds-elevation-surface p-2',
  dots: 'relative flex flex-col gap-6',
  dot: 'block size-3 rounded-full bg-ds-neutral-pressed',
  mark: 'absolute top-0 left-2 mt-2 block w-3 rounded-full bg-(--section-indicator-color) transition-[background-color] duration-300 ease-out',
  markInstant: 'transition-none',
}
