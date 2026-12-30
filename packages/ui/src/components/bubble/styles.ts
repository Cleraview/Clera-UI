import { cva } from 'class-variance-authority'

const boldRoles =
  'bg-(--bubble-bg) text-(--bubble-fg) [--bubble-fg-subtle:var(--bubble-fg)] [--bubble-accent:var(--bubble-fg)] [--bubble-edge:color-mix(in_oklab,var(--bubble-bg)_60%,black)] [--bubble-surface:var(--bubble-fg)] [--bubble-on-surface:var(--bubble-bg)] [--bubble-track:color-mix(in_oklab,var(--bubble-fg)_35%,var(--bubble-bg))]'
const darkInset =
  '[--bubble-inset:color-mix(in_oklab,var(--bubble-bg)_84%,black)] [--bubble-inset-hover:color-mix(in_oklab,var(--bubble-bg)_76%,black)]'
const inverseText = `[--bubble-fg:var(--text-color-ds-inverse)] ${darkInset} dark:[--bubble-inset:color-mix(in_oklab,var(--bubble-bg)_70%,white)] dark:[--bubble-inset-hover:color-mix(in_oklab,var(--bubble-bg)_60%,white)]`
const softRoles =
  'text-(--bubble-fg) [--bubble-fg:var(--text-color-ds-default)] [--bubble-fg-subtle:var(--text-color-ds-subtle)] [--bubble-accent:var(--text-color-ds-selected)] [--bubble-edge:var(--border-color-ds-selected)] [--bubble-inset:var(--background-color-ds-inverse-subtle)] [--bubble-inset-hover:var(--background-color-ds-inverse-subtle-hovered)] [--bubble-surface:var(--background-color-ds-primary-bold)] [--bubble-on-surface:var(--text-color-ds-inverse)] [--bubble-track:var(--background-color-ds-inverse-subtle-pressed)]'

export const BUBBLE_VARIANTS = [
  'primary',
  'light',
  'outline',
  'ghost',
  'success',
  'info',
  'warning',
  'destructive',
] as const

const reactionTones = {
  neutral: {
    tint: 'bg-ds-neutral',
    tintHover: 'hover:bg-ds-neutral-hovered',
    border: 'border-ds-bold',
    text: 'text-ds-subtle',
    bold: 'bg-ds-neutral-bold',
    boldHover: 'hover:bg-ds-neutral-bold-hovered',
    onBold: 'text-ds-inverse',
    ring: 'outline-(--border-color-ds-bold)',
  },
  primary: {
    tint: 'bg-ds-selected',
    tintHover: 'hover:bg-ds-selected-hovered',
    border: 'border-ds-selected',
    text: 'text-ds-selected',
    bold: 'bg-ds-primary-bold',
    boldHover: 'hover:bg-ds-primary-bold-hovered',
    onBold: 'text-ds-inverse',
    ring: 'outline-(--border-color-ds-selected)',
  },
  success: {
    tint: 'bg-ds-success',
    tintHover: 'hover:bg-ds-success-hovered',
    border: 'border-ds-success',
    text: 'text-ds-success',
    bold: 'bg-ds-success-bold',
    boldHover: 'hover:bg-ds-success-bold-hovered',
    onBold: 'text-ds-inverse',
    ring: 'outline-(--border-color-ds-success)',
  },
  info: {
    tint: 'bg-ds-info',
    tintHover: 'hover:bg-ds-info-hovered',
    border: 'border-ds-info',
    text: 'text-ds-info',
    bold: 'bg-ds-info-bold',
    boldHover: 'hover:bg-ds-info-bold-hovered',
    onBold: 'text-ds-inverse',
    ring: 'outline-(--border-color-ds-info)',
  },
  warning: {
    tint: 'bg-ds-warning',
    tintHover: 'hover:bg-ds-warning-hovered',
    border: 'border-ds-warning',
    text: 'text-ds-warning',
    bold: 'bg-ds-warning-bold',
    boldHover: 'hover:bg-ds-warning-bold-hovered',
    onBold: 'text-ds-warning-inverse',
    ring: 'outline-(--border-color-ds-warning)',
  },
  destructive: {
    tint: 'bg-ds-destructive',
    tintHover: 'hover:bg-ds-destructive-hovered',
    border: 'border-ds-destructive',
    text: 'text-ds-destructive',
    bold: 'bg-ds-destructive-bold',
    boldHover: 'hover:bg-ds-destructive-bold-hovered',
    onBold: 'text-ds-inverse',
    ring: 'outline-(--border-color-ds-destructive)',
  },
} as const

export type ReactionTone = keyof typeof reactionTones
export type ReactionFill = 'soft' | 'solid' | 'outline' | 'ghost'

export const reactionAppearance = ({
  color,
  variant,
  selected,
  interactive,
}: {
  color?: ReactionTone
  variant: ReactionFill
  selected: boolean
  interactive: boolean
}) => {
  const tone = reactionTones[color ?? (selected ? 'primary' : 'neutral')]
  const looks: Record<ReactionFill, [string, string, string]> = {
    soft: [
      `border-transparent ${tone.tint} ${tone.text}`,
      `${tone.border} ${tone.tint} ${tone.text}`,
      tone.tintHover,
    ],
    solid: [
      `border-transparent ${tone.bold} ${tone.onBold}`,
      `border-transparent ${tone.bold} ${tone.onBold} outline-2 outline-offset-1 ${tone.ring}`,
      tone.boldHover,
    ],
    outline: [
      `${tone.border} bg-ds-elevation-surface ${tone.text}`,
      `${tone.border} ${tone.tint} ${tone.text}`,
      tone.tintHover,
    ],
    ghost: [
      `border-transparent bg-transparent shadow-none ${tone.text}`,
      `border-transparent ${tone.tint} shadow-none ${tone.text}`,
      tone.tintHover,
    ],
  }
  const [rest, active, hover] = looks[variant]
  return [selected ? active : rest, interactive ? hover : '']
    .filter(Boolean)
    .join(' ')
}

export const styles = {
  root: cva('flex w-full items-end gap-(--bubble-avatar-gap)', {
    variants: {
      flush: {
        true: '[--bubble-avatar-gap:var(--spacing-space-md)]',
        false: '[--bubble-avatar-gap:calc(var(--spacing)*2)]',
      },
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
    defaultVariants: { side: 'start', position: 'single', flush: false },
  }),
  avatar: cva('flex shrink-0', {
    variants: {
      visible: {
        true: '',
        false: 'invisible',
      },
    },
  }),
  avatarAnchor: 'relative max-w-full',
  floatingAvatar: cva('absolute flex', {
    variants: {
      side: {
        start: 'end-[calc(100%+var(--bubble-avatar-gap))]',
        end: 'start-[calc(100%+var(--bubble-avatar-gap))]',
      },
      align: {
        bottom: 'bottom-0',
        center: 'top-1/2 -translate-y-1/2',
        top: 'top-0',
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
  name: cva(
    'max-w-full truncate text-ds-label-sm font-semibold text-ds-subtle',
    {
      variants: { flush: { true: '', false: 'px-space-sm' } },
      defaultVariants: { flush: false },
    }
  ),
  header: cva('flex min-w-0 items-center gap-space-xs self-stretch', {
    variants: {
      flush: { true: '', false: 'px-space-sm' },
      justify: {
        start: 'justify-start',
        end: 'justify-end',
        between: 'justify-between',
      },
    },
  }),
  headerName: 'min-w-0 truncate text-ds-label-sm font-semibold text-ds-subtle',
  headerDot: 'shrink-0 text-ds-label-xs text-ds-subtlest',
  headerTime:
    'inline-flex shrink-0 items-center gap-space-xs whitespace-nowrap text-ds-label-xs text-ds-subtlest',
  insideMeta: cva(
    'inline-flex items-center gap-1 whitespace-nowrap text-ds-label-xs leading-5 text-(--bubble-fg-subtle)',
    {
      variants: {
        float: {
          true: 'relative top-1.5 float-end ms-space-sm',
          false: 'shrink-0',
        },
      },
    }
  ),
  clampedText: 'line-clamp-(--bubble-lines) min-w-0',
  insideStatus: cva('inline-flex items-center gap-1', {
    variants: {
      status: {
        sending: '',
        sent: '',
        delivered: '',
        read: 'text-(--bubble-accent)',
        error: '',
      },
    },
  }),
  body: cva(
    'relative max-w-full whitespace-pre-wrap break-words rounded-2xl text-ds-body-md',
    {
      variants: {
        variant: {
          primary: `[--bubble-bg:var(--background-color-ds-primary-bold)] ${inverseText} ${boldRoles}`,
          success:
            'bg-(--bubble-bg) text-(--bubble-fg) [--bubble-bg:var(--background-color-ds-success)] [--bubble-fg:var(--text-color-ds-default)] [--bubble-fg-subtle:color-mix(in_oklab,var(--text-color-ds-default)_80%,var(--bubble-bg))] [--bubble-accent:var(--text-color-ds-success)] [--bubble-edge:var(--border-color-ds-success)] [--bubble-inset:color-mix(in_oklab,var(--border-color-ds-success)_10%,var(--bubble-bg))] [--bubble-inset-hover:color-mix(in_oklab,var(--border-color-ds-success)_18%,var(--bubble-bg))] [--bubble-surface:var(--background-color-ds-success-bold)] [--bubble-on-surface:var(--text-color-ds-inverse)] [--bubble-track:var(--background-color-ds-success-pressed)]',
          info: 'bg-(--bubble-bg) text-(--bubble-fg) [--bubble-bg:var(--background-color-ds-info)] [--bubble-fg:var(--text-color-ds-default)] [--bubble-fg-subtle:color-mix(in_oklab,var(--text-color-ds-default)_80%,var(--bubble-bg))] [--bubble-accent:var(--text-color-ds-info)] [--bubble-edge:var(--border-color-ds-info)] [--bubble-inset:color-mix(in_oklab,var(--border-color-ds-info)_10%,var(--bubble-bg))] [--bubble-inset-hover:color-mix(in_oklab,var(--border-color-ds-info)_18%,var(--bubble-bg))] [--bubble-surface:var(--background-color-ds-info-bold)] [--bubble-on-surface:var(--text-color-ds-inverse)] [--bubble-track:var(--background-color-ds-info-pressed)]',
          destructive:
            'bg-(--bubble-bg) text-(--bubble-fg) [--bubble-bg:var(--background-color-ds-destructive)] [--bubble-fg:var(--text-color-ds-default)] [--bubble-fg-subtle:color-mix(in_oklab,var(--text-color-ds-default)_80%,var(--bubble-bg))] [--bubble-accent:var(--text-color-ds-destructive)] [--bubble-edge:var(--border-color-ds-destructive)] [--bubble-inset:color-mix(in_oklab,var(--border-color-ds-destructive)_10%,var(--bubble-bg))] [--bubble-inset-hover:color-mix(in_oklab,var(--border-color-ds-destructive)_18%,var(--bubble-bg))] [--bubble-surface:var(--background-color-ds-destructive-bold)] [--bubble-on-surface:var(--text-color-ds-inverse)] [--bubble-track:var(--background-color-ds-destructive-pressed)]',
          warning:
            'bg-(--bubble-bg) text-(--bubble-fg) [--bubble-bg:var(--background-color-ds-warning)] [--bubble-fg:var(--text-color-ds-default)] [--bubble-fg-subtle:color-mix(in_oklab,var(--text-color-ds-default)_80%,var(--bubble-bg))] [--bubble-accent:var(--text-color-ds-warning)] [--bubble-edge:var(--border-color-ds-warning)] [--bubble-inset:color-mix(in_oklab,var(--border-color-ds-warning)_10%,var(--bubble-bg))] [--bubble-inset-hover:color-mix(in_oklab,var(--border-color-ds-warning)_18%,var(--bubble-bg))] [--bubble-surface:var(--background-color-ds-warning-bold)] [--bubble-on-surface:var(--text-color-ds-warning-inverse)] [--bubble-track:var(--background-color-ds-warning-pressed)]',
          light: `bg-(--bubble-bg) [--bubble-bg:var(--background-color-ds-neutral)] ${softRoles}`,
          outline: `border border-ds-default bg-transparent [--bubble-bg:var(--background-color-ds-elevation-surface)] ${softRoles}`,
          ghost: `bg-transparent py-0.5 [&>[data-bubble-media]]:mx-0 [--bubble-bg:var(--background-color-ds-elevation-surface)] ${softRoles}`,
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
        tailPlacement: {
          bottom: '',
          center: '',
          top: '',
        },
        tailSpace: {
          true: '',
          false: '',
        },
        insideMeta: {
          true: 'flow-root',
          false: '',
        },
        inlineMeta: {
          true: 'flex items-end gap-space-sm',
          false: '',
        },
      },
      compoundVariants: [
        {
          variant: [
            'primary',
            'light',
            'outline',
            'success',
            'info',
            'warning',
            'destructive',
          ],
          className: 'px-3 py-2',
        },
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
          tailPlacement: 'bottom',
          side: 'start',
          className: 'rounded-bl-none',
        },
        {
          tail: true,
          tailPlacement: 'bottom',
          side: 'end',
          className: 'rounded-br-none',
        },
        {
          tail: true,
          tailPlacement: 'top',
          side: 'start',
          className: 'rounded-tl-none',
        },
        {
          tail: true,
          tailPlacement: 'top',
          side: 'end',
          className: 'rounded-tr-none',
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
        tailPlacement: 'bottom',
        tailSpace: false,
        insideMeta: false,
        inlineMeta: false,
      },
    }
  ),
  tail: cva('pointer-events-none absolute h-3.5', {
    variants: {
      side: {
        start: '',
        end: '-scale-x-100',
      },
      placement: {
        bottom: '',
        center: 'top-1/2 -translate-y-1/2',
        top: '-scale-y-100',
      },
      outline: {
        true: 'w-2.5 fill-(--bubble-bg) stroke-(--border-color-ds-default)',
        false: 'w-[9px] fill-(--bubble-bg)',
      },
    },
    compoundVariants: [
      { outline: true, placement: 'bottom', className: '-bottom-px' },
      { outline: true, placement: 'top', className: '-top-px' },
      { outline: false, placement: 'bottom', className: 'bottom-0' },
      { outline: false, placement: 'top', className: 'top-0' },
      { outline: false, side: 'start', className: '-left-2' },
      { outline: false, side: 'end', className: '-right-2' },
      { outline: true, side: 'start', className: '-left-[9px]' },
      { outline: true, side: 'end', className: '-right-[9px]' },
    ],
  }),
  meta: cva(
    'flex items-center gap-space-xs text-ds-label-xs text-ds-subtlest',
    {
      variants: {
        flush: { true: '', false: 'px-space-xs' },
        side: {
          start: 'flex-row',
          end: 'flex-row-reverse',
        },
        align: {
          side: '',
          left: 'self-start rtl:self-end',
          right: 'self-end rtl:self-start',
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
        read: '',
        error: 'text-ds-destructive',
      },
      variant: {
        primary: '',
        success: '',
        info: '',
        destructive: '',
        warning: '',
        light: '',
        outline: '',
        ghost: '',
      },
    },
    compoundVariants: [
      {
        status: 'read',
        variant: ['primary', 'light', 'outline', 'ghost'],
        className: 'text-ds-selected',
      },
      { status: 'read', variant: 'success', className: 'text-ds-success' },
      { status: 'read', variant: 'info', className: 'text-ds-info' },
      {
        status: 'read',
        variant: 'destructive',
        className: 'text-ds-destructive',
      },
      { status: 'read', variant: 'warning', className: 'text-ds-warning' },
    ],
  }),
  statusIcon: 'inline-flex size-3.5 shrink-0 [&>svg]:size-full',
  reactions: cva('relative flex flex-nowrap gap-0.5', {
    variants: {
      flush: { true: '', false: 'px-space-sm' },
      side: {
        start: 'justify-start',
        end: 'justify-end',
      },
      align: {
        side: '',
        left: 'self-start rtl:self-end',
        right: 'self-end rtl:self-start',
      },
      edge: {
        top: 'z-[1]',
        bottom: '',
      },
      overlap: {
        true: '',
        false: '',
      },
    },
    compoundVariants: [
      { overlap: true, edge: 'bottom', className: '-mt-2.5' },
      { overlap: true, edge: 'top', className: '-mb-2.5' },
    ],
    defaultVariants: { align: 'side', edge: 'bottom' },
  }),
  reaction: cva(
    'inline-flex h-5 items-center gap-0.5 rounded-full border px-1 text-ds-label-xs font-semibold shadow-[0_0_0_2px_var(--background-color-ds-elevation-surface)] transition-colors duration-(--duration-ds-fast) data-[state=entering]:animate-ds-pop-in data-[state=exiting]:pointer-events-none data-[state=exiting]:animate-ds-scale-out motion-reduce:animate-none!',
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
  details: 'max-h-80 w-64 overflow-y-auto',
  tip: 'flex max-w-56 flex-col gap-0.5',
  tipName: 'font-semibold',
  detailsList: 'flex flex-col gap-space-xs',
  detailsGroup: 'flex flex-col gap-0.5',
  detailsHead: cva(
    'flex w-full items-center gap-space-sm rounded-md px-space-xs py-1 text-start text-ds-label-sm',
    {
      variants: {
        selected: {
          true: 'bg-ds-selected text-ds-selected',
          false: 'text-ds-default',
        },
        interactive: {
          true: 'cursor-pointer transition-colors duration-(--duration-ds-fast) focus-visible:outline-2 focus-visible:outline-(--border-color-ds-focused)',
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
  detailsEmoji:
    'inline-flex size-4 shrink-0 items-center justify-center text-ds-body-md leading-none [&>img]:size-full [&>svg]:size-full',
  detailsName: 'flex-1 truncate font-semibold',
  detailsCount: 'text-ds-label-sm text-ds-subtle tabular-nums',
  detailsUsers: 'flex flex-col gap-0.5 ps-space-sm',
  detailsUser:
    'flex items-center gap-space-sm px-space-xs py-0.5 text-ds-body-sm text-ds-default',
  detailsUserName: 'min-w-0 flex-1 truncate',
  detailsTime: 'shrink-0 text-ds-label-xs text-ds-subtle',
  detailsOthers: 'px-space-xs py-0.5 text-ds-label-xs text-ds-subtle',
  summaryEmoji: 'inline-flex items-center -space-x-0.5',
  emoji:
    'inline-flex size-3 items-center justify-center text-ds-label-sm leading-none [&>img]:size-full [&>svg]:size-full',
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
  reactionButton:
    'inline-flex size-7 cursor-pointer items-center justify-center rounded-full text-ds-subtle hover:bg-ds-neutral-subtle-hovered hover:text-ds-default focus-visible:outline-2 focus-visible:outline-(--border-color-ds-focused) aria-expanded:bg-ds-neutral-subtle aria-expanded:text-ds-default [&>svg]:size-4',
  reactionChipButton:
    'inline-flex h-5 cursor-pointer items-center justify-center rounded-full border border-ds-default bg-ds-elevation-surface px-1.5 text-ds-subtle shadow-[0_0_0_2px_var(--background-color-ds-elevation-surface)] transition-colors duration-(--duration-ds-fast) hover:bg-ds-neutral-subtle-hovered hover:text-ds-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-color-ds-focused) aria-expanded:border-ds-selected aria-expanded:bg-ds-selected aria-expanded:text-ds-selected [&>img]:size-3 [&>svg]:size-3',
  heart:
    'pointer-events-none absolute inset-0 z-10 flex items-center justify-center text-ds-heading-3xl leading-none drop-shadow-md animate-ds-heart motion-reduce:hidden [&>img]:size-10 [&>svg]:size-10',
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
        true: 'w-2/5 animate-[ds-progress-indeterminate_1.4s_ease-in-out_infinite] motion-reduce:w-full motion-reduce:animate-none',
        false: 'transition-[width] duration-300 ease-out',
      },
    },
  }),
  progressSkeleton:
    'absolute inset-0 flex items-center justify-center overflow-hidden rounded-[inherit]',
  progressValue: 'relative text-ds-label-sm font-semibold text-ds-default',
  typing: 'flex h-5 items-center gap-1',
  dot: 'size-1.5 rounded-full bg-current opacity-60 motion-safe:animate-bounce',
}
