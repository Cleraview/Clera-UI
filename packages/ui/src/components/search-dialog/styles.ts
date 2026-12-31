import { cn } from '@/utils/tailwind'

export const styles = {
  dialog: cn(
    'flex max-h-[min(640px,80dvh)] flex-col p-0',
    'max-sm:inset-x-0 max-sm:top-(--search-dialog-viewport-top,0px) max-sm:bottom-auto max-sm:h-(--search-dialog-viewport-height,100dvh) max-sm:max-h-none max-sm:w-screen max-sm:max-w-none max-sm:translate-x-0 max-sm:rounded-none'
  ),
  command: 'flex min-h-0 flex-1 flex-col rounded-none border-0 shadow-none',
  inputRow: 'relative flex items-center border-b border-ds-default',
  input: 'border-0 py-space-sm',
  escape:
    'mr-space-sm hidden shrink-0 rounded border border-ds-default px-1.5 py-0.5 text-ds-label-sm text-ds-subtle sm:inline-flex',
  close:
    'mr-space-xs inline-flex min-h-11 shrink-0 cursor-pointer items-center rounded-md px-space-sm text-ds-label-md font-semibold text-ds-link hover:bg-ds-neutral-subtle-hovered focus-visible:outline-2 focus-visible:outline-(--border-color-ds-focused) sm:hidden',
  list: 'max-h-none min-h-0 flex-1 overflow-y-auto p-space-xs',
  group:
    '[&_[cmdk-group-heading]]:text-ds-label-sm [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wide',
  item: 'min-h-11 gap-space-sm py-space-xs',
  itemAlign: { top: 'items-start', center: 'items-center' },
  icon: 'inline-flex size-5 shrink-0 items-center justify-center text-(--fill-ds-icon-subtle) [&_svg]:size-4',
  body: 'flex min-w-0 flex-1 flex-col gap-0.5',
  titleRow: 'flex min-w-0 items-baseline gap-space-xs',
  title: 'shrink-0 font-semibold text-ds-default',
  subtitle: 'min-w-0 truncate text-ds-subtle',
  badge: 'inline-flex shrink-0 self-center',
  iconTop: 'mt-0.5',
  gutter: 'w-5 shrink-0',
  tree: {
    base: 'pointer-events-none absolute left-[17.5px] border-(--border-color-ds-default)',
    stem: {
      center: 'top-[calc(50%+14px)] bottom-0 border-l',
      top: 'top-[30px] bottom-0 border-l',
    },
    middle: 'inset-y-0 border-l',
    last: {
      center: 'top-0 h-1/2 w-[18px] rounded-bl-md border-b border-l',
      top: 'top-0 h-4 w-[18px] rounded-bl-md border-b border-l',
    },
  },
  excerpt: 'truncate text-ds-body-sm text-ds-subtle',
  showAll: 'min-h-10 justify-end text-ds-label-md font-semibold text-ds-link',
  status: 'empty:hidden',
  note: 'flex items-center gap-space-sm px-space-sm py-space-sm text-ds-body-sm text-ds-subtle',
  retry:
    'inline-flex min-h-8 cursor-pointer items-center rounded-md border border-ds-default px-space-sm text-ds-label-md font-semibold text-ds-default hover:bg-ds-neutral-subtle-hovered focus-visible:outline-2 focus-visible:outline-(--border-color-ds-focused)',
  empty: 'px-space-md py-space-xl text-center text-ds-body-md text-ds-subtle',
  footer:
    'hidden items-center justify-between gap-space-md border-t border-ds-default px-space-md py-space-xs text-ds-label-sm text-ds-subtle sm:flex',
  hints: 'flex items-center gap-space-md',
  kbd: 'rounded border border-ds-default px-1 font-sans text-ds-label-sm',
  mark: 'rounded-sm bg-ds-accent-yellow-subtler px-px text-ds-default',
}
