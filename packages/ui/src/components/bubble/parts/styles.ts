import { cva } from 'class-variance-authority'

const focus =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-color-ds-focused)'

export const partStyles = {
  secondary: 'text-(--bubble-fg-subtle)',
  accent: 'text-(--bubble-accent)',
  inset: 'bg-(--bubble-inset)',
  quoteIcon: 'inline-flex shrink-0 [&>svg]:size-3.5',
  quoteHead: 'flex items-center gap-1',
  quote: cva(
    `mb-1.5 flex w-full min-w-0 flex-col rounded-lg border-s-[3px] border-(--bubble-edge) bg-(--bubble-inset) px-2 py-1 text-start ${focus}`,
    {
      variants: {
        interactive: {
          true: 'cursor-pointer hover:bg-(--bubble-inset-hover)',
          false: '',
        },
      },
    }
  ),
  quoteAuthor: 'text-ds-label-sm font-semibold',
  quoteText: 'line-clamp-2 text-ds-body-sm',
  media: cva('-mx-2 -mt-1 flex flex-col', {
    variants: { captioned: { true: '', false: '-mb-1' } },
  }),
  mediaFrame: 'overflow-hidden rounded-xl',
  caption: 'px-2 pt-1.5',
  imageGrid: cva('grid gap-0.5', {
    variants: {
      count: {
        1: 'grid-cols-1',
        2: 'grid-cols-2',
        3: 'grid-cols-2 grid-rows-2',
        4: 'grid-cols-2 grid-rows-2',
      },
    },
  }),
  imageTile: cva(`group/tile relative block overflow-hidden ${focus}`, {
    variants: {
      count: {
        1: 'w-64 max-w-full',
        2: 'size-32',
        3: 'size-32 first:row-span-2 first:h-full',
        4: 'size-32',
      },
      interactive: { true: 'cursor-pointer', false: '' },
    },
  }),
  image: cva('size-full max-h-80 object-cover', {
    variants: {
      interactive: {
        true: 'transition-transform duration-(--duration-ds-normal) ease-out group-hover/tile:scale-105 group-focus-visible/tile:scale-105 motion-reduce:transition-none motion-reduce:group-hover/tile:scale-100 motion-reduce:group-focus-visible/tile:scale-100',
        false: '',
      },
    },
  }),
  imageHover:
    'pointer-events-none absolute inset-0 flex items-center justify-center bg-ds-scrim opacity-0 transition-opacity duration-(--duration-ds-fast) group-hover/tile:opacity-100 group-focus-visible/tile:opacity-100 motion-reduce:transition-none',
  imageHoverIcon:
    'flex size-9 scale-90 items-center justify-center rounded-full bg-ds-scrim text-ds-on-scrim transition-transform duration-(--duration-ds-fast) group-hover/tile:scale-100 group-focus-visible/tile:scale-100 motion-reduce:transition-none [&>svg]:size-4',
  more: cva(
    'absolute inset-0 flex items-center justify-center bg-ds-scrim text-ds-heading-sm text-ds-on-scrim',
    {
      variants: {
        interactive: {
          true: 'transition-colors duration-(--duration-ds-fast) group-hover/tile:bg-ds-scrim-hovered group-focus-visible/tile:bg-ds-scrim-hovered motion-reduce:transition-none',
          false: '',
        },
      },
    }
  ),
  audio: 'flex min-w-56 items-center gap-space-sm',
  play: `inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-(--bubble-inset) text-(--bubble-fg) hover:bg-(--bubble-inset-hover) ${focus} [&>svg]:size-4`,
  stop: `-ms-1 inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-full bg-(--bubble-inset) text-(--bubble-fg) hover:bg-(--bubble-inset-hover) ${focus} [&>svg]:size-3.5`,
  wave: `flex h-8 flex-1 cursor-pointer items-center gap-[2px] rounded-sm ${focus}`,
  bar: cva('w-[3px] shrink-0 rounded-full', {
    variants: {
      played: { true: 'bg-(--bubble-surface)', false: 'bg-(--bubble-track)' },
    },
  }),
  audioMeta: 'flex flex-col items-end gap-0.5',
  time: 'text-ds-label-xs tabular-nums',
  rate: `cursor-pointer rounded-full bg-(--bubble-inset) px-1.5 text-(--bubble-fg) text-ds-label-xs font-semibold hover:bg-(--bubble-inset-hover) ${focus}`,
  video: 'relative block aspect-video w-64 max-w-full bg-(--bubble-inset)',
  videoPlay: `absolute inset-0 flex cursor-pointer items-center justify-center ${focus}`,
  videoPlayIcon:
    'flex size-12 items-center justify-center rounded-full bg-ds-scrim text-ds-on-scrim [&>svg]:ms-0.5 [&>svg]:size-5',
  videoDuration:
    'absolute end-2 bottom-2 rounded-sm bg-ds-scrim px-1.5 text-ds-label-xs font-semibold text-ds-on-scrim tabular-nums',
  file: 'flex min-w-56 items-center gap-space-sm',
  fileIcon:
    'flex size-10 shrink-0 items-center justify-center rounded-lg bg-(--bubble-inset) [&>svg]:size-5',
  fileText: 'flex min-w-0 flex-1 flex-col',
  fileName: 'truncate text-ds-body-md font-semibold',
  fileMeta: 'text-ds-label-xs',
  fileAction: `inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full hover:bg-(--bubble-inset) ${focus} [&>svg]:size-4`,
  link: `mt-1.5 block w-64 max-w-full overflow-hidden rounded-lg border-s-[3px] border-(--bubble-edge) bg-(--bubble-inset) hover:bg-(--bubble-inset-hover) ${focus}`,
  linkSiteRow: 'flex items-center gap-1 [&_svg]:size-3.5',
  linkImage: 'aspect-[1.91/1] w-full object-cover',
  linkText: 'flex flex-col gap-0.5 px-2 py-1.5',
  linkSite: 'text-ds-label-xs font-semibold uppercase',
  linkTitle: 'line-clamp-2 text-ds-body-sm font-semibold',
  linkDescription: 'line-clamp-2 text-ds-body-sm',
}
