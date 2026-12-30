export const classInputStyles = {
  fieldColumn: 'flex w-full min-w-0 flex-col',
  field: 'relative w-full',
  underlines:
    'pointer-events-none absolute flex items-center overflow-hidden text-transparent',
  underlineText: 'whitespace-pre',
  markedClass: {
    invalid:
      'underline decoration-(--text-color-ds-destructive) decoration-wavy decoration-1 underline-offset-3',
    unknown:
      'underline decoration-(--text-color-ds-warning) decoration-wavy decoration-1 underline-offset-3',
  },
  classWarnings:
    'm-0! mt-1! flex list-none flex-col gap-0.5 p-0! text-ds-label-sm! text-ds-warning',
  panel: 'flex w-md max-w-[calc(100vw-2rem)] flex-col',
  suggestions:
    'ds-scrollbar-thin m-0! flex max-h-80 list-none flex-col overflow-y-auto p-space-xs!',
  suggestion:
    'flex cursor-pointer items-center gap-space-sm rounded-md px-space-sm py-1.5 text-ds-default',
  suggestionActive: 'bg-ds-selected text-ds-selected',
  suggestionBody: 'flex min-w-0 flex-1 flex-col',
  suggestionName: 'truncate font-mono text-ds-label-sm!',
  suggestionMatch: 'font-bold text-ds-accent-blue',
  suggestionDetail: 'truncate font-mono text-ds-label-xs! text-ds-subtle',
  suggestionDetailActive: 'text-ds-selected',
  suggestionMeta: 'flex shrink-0 items-center',
  sourceBadge: 'shrink-0',
  swatch: 'size-5 shrink-0 rounded-sm border border-ds-default',
  textSwatch:
    'flex size-5 shrink-0 items-center justify-center rounded-sm border border-ds-default bg-ds-elevation-surface-overlay text-ds-label-xs! font-bold',
  kindIcon: 'flex size-5 shrink-0 items-center justify-center text-ds-subtle',
  noSuggestions: 'm-0! px-space-sm py-2 text-ds-label-sm! text-ds-subtle',
  summary:
    'm-0! border-t border-ds-default px-space-sm py-1.5 text-ds-label-xs! text-ds-subtle',
  propErrors:
    'm-0! flex list-none flex-col gap-0.5 p-0! text-ds-label-sm! text-ds-destructive',
}
