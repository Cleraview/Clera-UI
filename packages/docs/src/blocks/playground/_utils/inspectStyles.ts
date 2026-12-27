const tint = (token: string) =>
  `color-mix(in srgb, var(${token}) 70%, transparent)`

export const INSPECT_COLORS = {
  padding: tint('--background-color-ds-accent-magenta-subtle'),
  margin: tint('--background-color-ds-accent-orange-subtle'),
  outline: 'var(--border-color-ds-accent-blue)',
  sizeBadge: 'var(--background-color-ds-accent-blue-bolder)',
  distance: 'var(--background-color-ds-accent-red-bolder)',
  rulerSurface: tint('--background-color-ds-elevation-surface-raised'),
  rulerTick: 'var(--border-color-ds-bold)',
  rulerHighlight: tint('--background-color-ds-accent-blue-subtle'),
  halo: '0 0 0 1px var(--background-color-ds-elevation-surface)',
}

export const RULER_SIZE = 16

export const RULER_MINOR_STEP = 10

export const RULER_MAJOR_STEP = 100
