import { cva } from 'class-variance-authority'

const boldRoles =
  'bg-(--bubble-bg) text-(--bubble-fg) [--bubble-fg-subtle:color-mix(in_oklab,var(--bubble-fg)_72%,var(--bubble-bg))] [--bubble-accent:var(--bubble-fg)] [--bubble-edge:color-mix(in_oklab,var(--bubble-bg)_60%,black)] [--bubble-inset:color-mix(in_oklab,var(--bubble-bg)_84%,black)] [--bubble-inset-hover:color-mix(in_oklab,var(--bubble-bg)_76%,black)] [--bubble-surface:var(--bubble-fg)] [--bubble-on-surface:var(--bubble-bg)] [--bubble-track:color-mix(in_oklab,var(--bubble-fg)_35%,var(--bubble-bg))]'
const lightText =
  '[--bubble-fg:var(--text-color-ds-inverse)] dark:[--bubble-fg:var(--text-color-ds-default)]'
const softRoles =
  'text-(--bubble-fg) [--bubble-fg:var(--text-color-ds-default)] [--bubble-fg-subtle:var(--text-color-ds-subtle)] [--bubble-accent:var(--text-color-ds-selected)] [--bubble-edge:var(--border-color-ds-selected)] [--bubble-inset:var(--background-color-ds-inverse-subtle)] [--bubble-inset-hover:var(--background-color-ds-inverse-subtle-hovered)] [--bubble-surface:var(--background-color-ds-primary-bold)] [--bubble-on-surface:var(--text-color-ds-inverse)] [--bubble-track:var(--background-color-ds-inverse-subtle-pressed)]'

export const BUBBLE_VARIANTS = [
  'primary',
  'light',
  'outline',
  'success',
  'info',
  'warning',
  'destructive',
] as const

export const styles = {
  root: cva('flex w-full items-end gap-space-xs', {
    variants: {
      side: {
        start: 'flex-row',
        end: 'flex-row-reverse',
      },
      position: {
        single: '',
        first: '',
        middle: '',
        last: '',
      },
    },
    compoundVariants: [{ position: ['middle', 'last'], className: 'mt-0.5' }],
    defaultVariants: { side: 'start', position: 'single' },
  }),
  avatar: cva('flex shrink-0', {
    variants: {
      visible: {
        true: '',
        false: 'invisible',
      },
    },
  }),
  column: cva(
    'relative flex min-w-0 max-w-[min(75%,36rem)] flex-col gap-space-xs',
    {
      variants: {
        side: {
          start: 'items-start origin-bottom-left',
          end: 'items-end origin-bottom-right',
        },
        animate: {
          true: 'animate-ds-bubble-in motion-reduce:animate-none',
          false: '',
        },
        longPress: {
          true: '[-webkit-touch-callout:none]',
          false: '',
        },
      },
      defaultVariants: { animate: false, longPress: false },
    }
  ),
  name: 'px-space-sm text-label-sm font-semibold text-ds-subtle',
  body: cva(
    'relative max-w-full whitespace-pre-wrap break-words rounded-2xl px-3 py-2 text-body-md',
    {
      variants: {
        variant: {
          primary: `[--bubble-bg:var(--background-color-ds-primary-bold)] ${lightText} ${boldRoles}`,
          success: `[--bubble-bg:var(--background-color-ds-success-bold)] ${lightText} ${boldRoles}`,
          info: `[--bubble-bg:var(--background-color-ds-info-bold)] ${lightText} ${boldRoles}`,
          destructive: `[--bubble-bg:var(--background-color-ds-destructive-bold)] ${lightText} ${boldRoles}`,
          warning: `[--bubble-bg:var(--background-color-ds-warning-bold)] [--bubble-fg:var(--text-color-ds-warning-inverse)] ${boldRoles}`,
          light: `bg-(--bubble-bg) [--bubble-bg:var(--background-color-ds-neutral)] ${softRoles}`,
          outline: `border border-ds-default bg-transparent [--bubble-bg:var(--background-color-ds-elevation-surface)] ${softRoles}`,
        },
        side: {
          start: '',
          end: '',
        },
        position: {
          single: '',
          first: '',
          middle: '',
          last: '',
        },
        tail: {
          true: '',
          false: '',
        },
        tailSpace: {
          true: '',
          false: '',
        },
      },
      compoundVariants: [
        { tailSpace: true, side: 'start', className: 'ms-2' },
        { tailSpace: true, side: 'end', className: 'me-2' },
        { side: 'start', position: 'first', className: 'rounded-bl-sm' },
        {
          side: 'start',
          position: 'middle',
          className: 'rounded-tl-sm rounded-bl-sm',
        },
        { side: 'start', position: 'last', className: 'rounded-tl-sm' },
        { side: 'end', position: 'first', className: 'rounded-br-sm' },
        {
          side: 'end',
          position: 'middle',
          className: 'rounded-tr-sm rounded-br-sm',
        },
        { side: 'end', position: 'last', className: 'rounded-tr-sm' },
        {
          tail: true,
          side: 'start',
          position: ['single', 'last'],
          className: 'rounded-bl-none',
        },
        {
          tail: true,
          side: 'end',
          position: ['single', 'last'],
          className: 'rounded-br-none',
        },
        {
          tail: true,
          variant: 'outline',
          className: 'bg-ds-elevation-surface',
        },
      ],
      defaultVariants: {
        variant: 'light',
        side: 'start',
        position: 'single',
        tail: false,
        tailSpace: false,
      },
    }
  ),
  tail: cva('pointer-events-none absolute h-3.5', {
    variants: {
      side: {
        start: '',
        end: '-scale-x-100',
      },
      outline: {
        true: '-bottom-px w-2.5 fill-(--bubble-bg) stroke-(--border-color-ds-default)',
        false: 'bottom-0 w-[9px] fill-(--bubble-bg)',
      },
    },
    compoundVariants: [
      { outline: false, side: 'start', className: '-left-2' },
      { outline: false, side: 'end', className: '-right-2' },
      { outline: true, side: 'start', className: '-left-[9px]' },
      { outline: true, side: 'end', className: '-right-[9px]' },
    ],
  }),
  meta: cva(
    'flex items-center gap-space-xs px-space-xs text-label-xs text-ds-subtlest',
    {
      variants: {
        side: {
          start: 'flex-row',
          end: 'flex-row-reverse',
        },
      },
    }
  ),
  status: cva('inline-flex items-center gap-1', {
    variants: {
      status: {
        sending: 'text-ds-subtlest',
        sent: 'text-ds-subtlest',
        delivered: 'text-ds-subtlest',
        read: 'text-ds-selected',
        error: 'text-ds-destructive',
      },
    },
  }),
  statusIcon: 'inline-flex size-3.5 shrink-0 [&>svg]:size-full',
  reactions: cva('relative flex flex-nowrap gap-0.5 px-space-sm', {
    variants: {
      side: {
        start: 'justify-start',
        end: 'justify-end',
      },
      overlap: {
        true: '-mt-2.5',
        false: '',
      },
    },
  }),
  reaction: cva(
    'inline-flex h-5 items-center gap-0.5 rounded-full border px-1 text-label-xs font-semibold shadow-[0_0_0_2px_var(--background-color-ds-elevation-surface)] transition-colors duration-(--duration-ds-fast) data-[state=entering]:animate-ds-pop-in data-[state=exiting]:pointer-events-none data-[state=exiting]:animate-ds-scale-out motion-reduce:animate-none!',
    {
      variants: {
        selected: {
          true: 'border-ds-selected bg-ds-selected text-ds-selected',
          false: 'border-ds-default bg-ds-elevation-surface text-ds-subtle',
        },
        interactive: {
          true: 'cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-color-ds-focused)',
          false: '',
        },
      },
      compoundVariants: [
        {
          selected: false,
          interactive: true,
          className: 'hover:bg-ds-neutral-subtle-hovered',
        },
        {
          selected: true,
          interactive: true,
          className: 'hover:bg-ds-selected-hovered',
        },
      ],
    }
  ),
  menuRow: 'flex w-full min-w-40 items-center gap-space-sm',
  menuName: 'flex-1 truncate',
  menuCount: 'text-label-sm text-ds-subtle tabular-nums',
  summaryEmoji: 'inline-flex items-center -space-x-0.5',
  emoji:
    'inline-flex size-3 items-center justify-center text-xs leading-none [&>img]:size-full [&>svg]:size-full',
  emojiWrap: 'relative inline-flex',
  emojiMotion: cva('inline-flex items-center motion-reduce:animate-none', {
    variants: {
      motion: {
        react: 'animate-ds-react',
        unreact: 'animate-ds-unreact',
        none: '',
      },
    },
    defaultVariants: { motion: 'none' },
  }),
  picker: cva(
    'group/picker absolute z-20 flex items-center gap-0.5 rounded-full border border-ds-default bg-ds-elevation-surface p-1 shadow-(--shadow-ds-elevation-overlay) data-[state=entering]:animate-ds-pop-in data-[state=exiting]:animate-ds-scale-out motion-reduce:animate-none!',
    {
      variants: {
        placement: {
          top: 'bottom-full mb-1',
          bottom: 'top-full mt-1',
          left: 'right-full top-1/2 mr-1 -translate-y-1/2 origin-right',
          right: 'left-full top-1/2 ml-1 -translate-y-1/2 origin-left',
        },
        side: {
          start: '',
          end: '',
        },
        anchor: {
          bubble: '',
          button: '',
        },
      },
      compoundVariants: [
        {
          anchor: 'bubble',
          placement: 'top',
          side: 'start',
          className: 'start-0 origin-bottom-left',
        },
        {
          anchor: 'bubble',
          placement: 'top',
          side: 'end',
          className: 'end-0 origin-bottom-right',
        },
        {
          anchor: 'bubble',
          placement: 'bottom',
          side: 'start',
          className: 'start-0 origin-top-left',
        },
        {
          anchor: 'bubble',
          placement: 'bottom',
          side: 'end',
          className: 'end-0 origin-top-right',
        },
        {
          anchor: 'button',
          placement: ['top', 'bottom'],
          className: 'left-1/2 -translate-x-1/2',
        },
        { anchor: 'button', placement: 'top', className: 'origin-bottom' },
        { anchor: 'button', placement: 'bottom', className: 'origin-top' },
      ],
      defaultVariants: { placement: 'top', side: 'start', anchor: 'bubble' },
    }
  ),
  pickerAnchor: 'relative flex',
  pickerOption: cva(
    'inline-flex size-8 cursor-pointer items-center justify-center rounded-full text-xl leading-none transition-[scale,translate,background-color] duration-(--duration-ds-fast) ease-(--ease-ds-spring) hover:-translate-y-1 hover:scale-125 focus-visible:-translate-y-1 focus-visible:scale-125 focus-visible:outline-2 focus-visible:outline-(--border-color-ds-focused) group-data-[state=entering]/picker:animate-ds-pop-in motion-reduce:animate-none! motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100',
    {
      variants: {
        selected: {
          true: 'bg-ds-selected',
          false: 'hover:bg-ds-neutral-subtle-hovered',
        },
      },
    }
  ),
  pickerEmoji:
    'inline-flex size-6 items-center justify-center [&>img]:size-full [&>svg]:size-full',
  reactionButton:
    'inline-flex size-7 cursor-pointer items-center justify-center rounded-full text-ds-subtle hover:bg-ds-neutral-subtle-hovered hover:text-ds-default focus-visible:outline-2 focus-visible:outline-(--border-color-ds-focused) aria-expanded:bg-ds-neutral-subtle aria-expanded:text-ds-default [&>svg]:size-4',
  heart:
    'pointer-events-none absolute inset-0 z-10 flex items-center justify-center text-4xl leading-none drop-shadow-md animate-ds-heart motion-reduce:hidden',
  retry:
    'cursor-pointer rounded-sm font-semibold text-ds-destructive underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-color-ds-focused)',
  actions: cva(
    'flex shrink-0 items-center gap-1 self-center opacity-0 transition-opacity group-hover/bubble:opacity-100 group-focus-within/bubble:opacity-100',
    {
      variants: {
        pinned: {
          true: 'opacity-100',
          false: '',
        },
      },
      defaultVariants: { pinned: false },
    }
  ),
  inlineRow: 'flex items-center gap-space-sm',
  inlineContent: 'min-w-0 flex-1',
  innerActions:
    '-me-1.5 flex shrink-0 items-center gap-0.5 [&_button]:text-inherit',
  cornerActions: cva(
    'absolute z-10 flex items-center gap-0.5 rounded-md border border-ds-default bg-ds-elevation-surface p-0.5 text-ds-default shadow-(--shadow-ds-elevation-raised) opacity-0 transition-opacity group-hover/bubble:opacity-100 group-focus-within/bubble:opacity-100',
    {
      variants: {
        placement: {
          'top-left': '-top-4 left-2',
          'top-right': '-top-4 right-2',
          'bottom-left': '-bottom-4 left-2',
          'bottom-right': '-bottom-4 right-2',
        },
      },
    }
  ),
  progressBorder: 'max-w-full p-[3px]',
  progressTrack:
    'mt-space-sm h-1 w-full min-w-24 overflow-hidden rounded-full bg-(--bubble-track)',
  progressFill: cva('h-full rounded-full bg-(--bubble-surface)', {
    variants: {
      indeterminate: {
        true: 'w-2/5 animate-[progress-indeterminate_1.4s_ease-in-out_infinite] motion-reduce:w-full motion-reduce:animate-none',
        false: 'transition-[width] duration-300 ease-out',
      },
    },
  }),
  progressSkeleton:
    'absolute inset-0 flex items-center justify-center overflow-hidden rounded-[inherit]',
  progressValue: 'relative text-label-sm font-semibold text-ds-default',
  typing: 'flex h-5 items-center gap-1',
  dot: 'size-1.5 rounded-full bg-current opacity-60 motion-safe:animate-bounce',
}

export default styles
