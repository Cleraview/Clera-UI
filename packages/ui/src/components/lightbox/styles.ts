import { cva } from 'class-variance-authority'

const control =
  'bg-ds-scrim text-ds-on-scrim hover:bg-ds-scrim-hovered focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-color-ds-focused)'

export const styles = {
  overlay: 'bg-ds-scrim-bold backdrop-blur-none',
  content: 'flex flex-col bg-transparent text-ds-on-scrim outline-none',
  toolbar:
    'flex shrink-0 items-center justify-between gap-space-sm px-space-md py-space-sm',
  counter: 'text-ds-label-md tabular-nums text-ds-on-scrim',
  toolbarEnd: 'ms-auto flex items-center gap-space-xs',
  control,
  stage:
    'relative flex min-h-0 flex-1 touch-pan-y select-none items-center justify-center px-space-md',
  figure: 'm-0 flex size-full min-h-0 flex-col items-center justify-center',
  image: cva(
    'min-h-0 max-w-full shrink object-contain transition-opacity duration-(--duration-ds-normal) motion-reduce:transition-none',
    {
      variants: {
        loaded: { true: 'opacity-100', false: 'opacity-0' },
      },
    }
  ),
  caption:
    'mt-space-sm max-w-2xl shrink-0 text-center text-ds-body-md text-ds-on-scrim',
  nav: cva('absolute top-1/2 z-[1] -translate-y-1/2', {
    variants: {
      direction: {
        previous: 'start-space-md',
        next: 'end-space-md',
      },
    },
  }),
  navIcon: 'rtl:-scale-x-100',
  thumbnails:
    'flex shrink-0 justify-center gap-space-xs overflow-x-auto px-space-md py-space-sm',
  thumbnail: cva(
    'size-14 shrink-0 cursor-pointer overflow-hidden rounded-md border-2 transition-opacity duration-(--duration-ds-fast) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-color-ds-focused)',
    {
      variants: {
        active: {
          true: 'border-ds-selected opacity-100',
          false: 'border-transparent opacity-60 hover:opacity-100',
        },
      },
    }
  ),
  thumbnailImage: 'size-full object-cover',
}
