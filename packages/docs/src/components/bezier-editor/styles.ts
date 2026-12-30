export const curveStroke = 'text-ds-default'
export const accentStroke = 'text-ds-selected'
export const gridStroke = 'text-(--border-color-ds-default)/60'
export const guideStroke = 'text-(--border-color-ds-default)'
export const focusStroke = 'text-(--border-color-ds-focused)'
export const handleFill = 'text-(--background-color-ds-elevation-surface)'

export const axisLabel =
  'text-[10px] font-semibold tracking-[0.2em] text-ds-subtle uppercase'
export const sectionHeader =
  'sticky top-0 z-10 bg-ds-elevation-surface-sunken px-space-sm py-space-xs text-ds-label-sm! font-semibold text-ds-default'
export const presetTile =
  'size-11 rounded-md border border-ds-default p-0 aria-pressed:border-ds-selected aria-pressed:bg-ds-selected'

export const CURVE_SIZE = {
  width: 300,
  maxHeight: 380,
  padding: 6,
  paddingX: 0,
} as const
export const THUMBNAIL_SIZE = { width: 40, height: 40, padding: 6 } as const
export const PLAYBACK_DURATION_MS = 1200
export const GRID_DIVISIONS = 10
