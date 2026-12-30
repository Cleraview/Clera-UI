import type { BadgeProps } from '@ui/components/badge'
import type { JsonValueType } from './_utils/json'

export const typeBadgeVariants: Record<JsonValueType, BadgeProps['variant']> = {
  string: 'success',
  number: 'info',
  boolean: 'warning',
  array: 'primary',
  object: 'light',
  null: 'light',
  jsx: 'secondary',
  function: 'secondary',
  empty: 'light',
}

export const jsonEditorStyles = {
  typeBadge: 'shrink-0 font-mono',
  typePicker:
    'inline-flex min-h-6 shrink-0 cursor-pointer items-center rounded-md hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-color-ds-focused)',
  treeLevel: 'flex flex-col gap-space-xs',
  treeList: 'm-0! flex list-none flex-col gap-space-xs p-0!',
  treeItem: 'm-0! flex list-none flex-col gap-1',
  treeRow: 'flex min-h-8 items-center gap-space-xs',
  treeToggle:
    'inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded text-ds-subtle hover:bg-ds-neutral-subtle-hovered hover:text-ds-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-color-ds-focused)',
  treeChevron: 'size-4 transition-transform motion-reduce:transition-none',
  treeSpacer: 'size-6 shrink-0',
  treeKey:
    'max-w-40 shrink-0 truncate font-mono text-ds-label-sm! font-semibold text-ds-default',
  treeCount: 'min-w-0 flex-1 text-ds-label-sm! text-ds-subtle',
  treeValue: 'flex min-w-0 flex-1 items-center',
  treeChildren: 'ms-3 border-s border-ds-default ps-space-sm',
  treeEmpty: 'm-0! text-ds-label-sm! text-ds-subtle',
  fieldErrors:
    'm-0! ms-7! flex list-none flex-col gap-0.5 p-0! text-ds-label-sm! text-ds-destructive',
  readOnly:
    'flex min-w-0 items-center gap-space-xs text-ds-label-sm! text-ds-subtle',
  readOnlyCode: 'truncate rounded bg-ds-neutral px-1 font-mono text-ds-default',
  multiline:
    'w-full resize-y rounded-md border border-ds-default bg-ds-elevation-surface px-space-sm py-space-xs font-mono text-ds-label-sm! text-ds-default outline-none focus:border-ds-selected',
  inputInvalid: 'border-ds-destructive',
  addRow: 'flex flex-wrap items-center gap-space-xs',
  addButtonRow: 'flex items-center gap-space-xs',
  addButton: '-ms-2',
  pendingKey:
    'inline-flex h-8 items-center rounded-md bg-ds-neutral px-space-sm font-mono text-ds-label-sm! text-ds-default',
  layout: 'grid gap-space-md md:grid-cols-2 md:items-start',
  pane: 'flex min-w-0 flex-col gap-space-sm md:max-h-[65vh]',
  codePane: 'flex min-w-0 flex-col gap-space-sm md:max-h-[65vh]',
  codePaneMaximized: 'flex min-h-0 min-w-0 flex-1 flex-col gap-space-sm',
  paneActions: 'flex items-center gap-space-sm',
  maximizedDialog: 'flex flex-col',
  maximizedContent: 'flex min-h-0 flex-1 flex-col overflow-hidden',
  paneScroll:
    'ds-scrollbar-thin -mx-1 min-h-0 overflow-y-auto px-1 pt-2 pb-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-color-ds-focused) md:flex-1',
  wideContent: 'overflow-hidden',
  narrowContent: 'max-h-[70vh] overflow-y-auto',
  paneHeader: 'flex items-center justify-between gap-space-sm',
  paneTitle: 'm-0! text-ds-label-md! font-semibold text-ds-default',
  staleNote:
    'm-0! rounded-md bg-ds-warning px-space-sm py-space-xs text-ds-label-sm! text-ds-default',
  staleTree: 'pointer-events-none opacity-60',
  codeFrame:
    'ds-scrollbar-thin flex max-h-[50vh] min-h-40 flex-col md:max-h-none md:min-h-40 md:flex-1 overflow-auto rounded-md border border-ds-default bg-ds-elevation-surface-sunken focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-(--border-color-ds-focused)',
  codeFrameInvalid: 'border-ds-destructive',
  codeFrameFill: 'max-h-none flex-1',
  codeGrid:
    'relative flex min-w-max shrink-0 grow font-mono text-mono leading-6',
  gutter:
    'sticky left-0 z-10 flex shrink-0 cursor-default select-none flex-col bg-ds-elevation-surface-sunken py-space-sm ps-space-sm pe-space-xs tabular-nums text-ds-code-line-number',
  gutterRow: 'flex h-6 items-center justify-end gap-0.5',
  foldButton:
    'inline-flex size-6 cursor-pointer items-center justify-center rounded text-ds-subtle hover:bg-ds-neutral-subtle-hovered hover:text-ds-default',
  foldButtonFolded: 'text-ds-default',
  foldSpacer: 'size-6 shrink-0',
  foldMarker: 'rounded-sm bg-ds-neutral text-ds-subtle',
  indentGuides: 'pointer-events-none absolute inset-y-0 start-0 ms-space-xs',
  indentGuide: 'absolute inset-y-0 border-s border-ds-default',
  gutterError: 'font-semibold text-ds-destructive',
  codeArea: 'relative flex-1',
  codeLines: 'm-0 whitespace-pre bg-transparent py-space-sm text-ds-code',
  codeLine: 'relative min-h-6 ps-space-xs pe-space-md',
  codeLineError: 'bg-ds-destructive',
  textarea:
    'absolute inset-0 m-0 cursor-text resize-none overflow-hidden whitespace-pre border-0 bg-transparent py-space-sm ps-space-xs pe-space-md font-mono text-mono leading-6 text-transparent caret-(--text-color-ds-default) outline-none selection:bg-ds-warning-bold/40 selection:text-transparent',
  issues:
    'ds-scrollbar-thin m-0! flex max-h-32 list-none flex-col gap-space-xs overflow-y-auto p-0!',
  issueButton:
    'flex w-full cursor-pointer items-start gap-space-xs rounded-md px-space-xs py-1 text-left text-ds-label-sm! text-ds-destructive hover:bg-ds-neutral-subtle-hovered focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-color-ds-focused)',
  issueIconBox: 'flex h-lh shrink-0 items-center',
  issueIcon: 'size-4',
  keyHints: 'flex flex-wrap items-center gap-x-space-md gap-y-1',
  keyHint:
    'm-0! flex flex-wrap items-center gap-1 text-ds-label-xs! text-ds-subtle',
  key: 'rounded-sm border border-ds-default bg-ds-neutral-subtle px-1 font-mono text-ds-label-xs! text-ds-default',
  pageToaster: 'pointer-events-auto',
  typeSummary: 'text-ds-code-md break-all',
  valid:
    'm-0! flex items-center gap-space-xs text-ds-label-sm! text-ds-success',
}
