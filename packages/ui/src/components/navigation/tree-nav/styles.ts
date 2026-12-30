import { cn } from '@/utils/tailwind'
import { cva } from 'class-variance-authority'

const focus =
  'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--border-color-ds-focused)'

export const styles = {
  root: 'flex flex-col gap-space-xs text-ds-body-md',
  section: 'flex flex-col',
  sectionHeading: 'm-0',
  sectionLabel:
    'flex min-h-8 items-center pl-1.5 text-ds-label-sm font-semibold text-ds-subtlest',
  sectionRow: cva(
    'relative flex min-h-8 items-center gap-1 rounded-md pr-1 text-ds-body-md transition-colors',
    {
      variants: {
        active: {
          true: 'bg-ds-selected text-ds-selected before:absolute before:top-1/2 before:left-0 before:h-3 before:w-0.5 before:-translate-y-1/2 before:rounded-full before:bg-(--border-color-ds-selected)',
          false: 'text-ds-default hover:bg-ds-neutral-subtle-hovered',
        },
      },
      defaultVariants: { active: false },
    }
  ),
  sectionLinkRow: cva('relative rounded-md transition-colors', {
    variants: {
      active: {
        true: 'bg-ds-selected text-ds-selected before:absolute before:top-1/2 before:left-0 before:h-3 before:w-0.5 before:-translate-y-1/2 before:rounded-full before:bg-(--border-color-ds-selected)',
        false: 'text-ds-default hover:bg-ds-neutral-subtle-hovered',
      },
    },
    defaultVariants: { active: false },
  }),
  sectionLink: `flex min-h-8 items-center rounded-md py-1.5 pr-space-xs pl-1.5 text-ds-body-md font-semibold no-underline text-inherit ${focus}`,
  list: 'm-0 flex list-none flex-col p-0',
  branch: cn(
    '[&>li]:relative [&>li]:before:pointer-events-none [&>li]:before:absolute [&>li]:before:inset-y-0 [&>li]:before:left-(--tree-guide) [&>li]:before:w-px [&>li]:before:bg-(--border-color-ds-default)',
    '[&>li:first-child]:before:-top-2 [&>li:last-child]:before:bottom-[calc(100%-1rem)]'
  ),
  row: cva(
    'relative flex min-h-8 items-center gap-1 rounded-md pr-1 transition-colors',
    {
      variants: {
        active: {
          true: 'bg-ds-selected text-ds-selected before:absolute before:top-1/2 before:left-0 before:h-3 before:w-0.5 before:-translate-y-1/2 before:rounded-full before:bg-(--border-color-ds-selected)',
          false: 'text-ds-subtle hover:bg-ds-neutral-subtle-hovered',
        },
      },
      defaultVariants: { active: false },
    }
  ),
  toggle: `inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-sm text-ds-subtle transition-colors hover:bg-ds-neutral-subtle-hovered hover:text-ds-default ${focus}`,
  toggleIcon: 'size-3.5 transition-transform duration-200',
  spacer: 'size-6 shrink-0',
  link: `flex min-h-8 min-w-0 flex-1 items-center gap-space-xs rounded-sm py-1.5 pr-1 font-semibold no-underline text-inherit ${focus}`,
  branchButton: cva(
    `flex min-h-8 min-w-0 flex-1 cursor-pointer items-center gap-1 rounded-md py-1.5 pr-1 text-left font-semibold ${focus}`,
    {
      variants: {
        disabled: { true: 'text-ds-subtlest', false: 'text-inherit' },
      },
      defaultVariants: { disabled: false },
    }
  ),
  toggleSlot:
    'inline-flex size-6 shrink-0 items-center justify-center text-ds-subtle',
  disabled:
    'flex min-h-8 min-w-0 flex-1 cursor-pointer items-center gap-space-xs py-1.5 pr-1 font-semibold text-ds-subtlest',
  label: 'relative -top-px min-w-0 flex-1 truncate',
  badge: 'ml-auto inline-flex shrink-0',
}
