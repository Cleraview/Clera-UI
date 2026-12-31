export const SECTION_INDICATOR_COLORS = [
  'blue',
  'green',
  'orange',
  'violet',
  'magenta',
  'teal',
  'lime',
  'yellow',
  'red',
  'primary',
  'info',
  'success',
  'warning',
  'destructive',
  'discovery',
  'neutral',
] as const

export type SectionIndicatorColor = (typeof SECTION_INDICATOR_COLORS)[number]

export const PALETTE: SectionIndicatorColor[] = [
  'blue',
  'green',
  'orange',
  'violet',
  'magenta',
  'teal',
  'lime',
  'yellow',
]

export const colorValue = (color: SectionIndicatorColor) =>
  `var(--background-color-ds-${color}-bold)`

export interface SectionProgress {
  index: number
  progress: number
}

export const arrivalProgress = (
  distanceToNext: number | null,
  zone: number
) => {
  if (distanceToNext === null || zone <= 0) return 0
  return Math.min(1, Math.max(0, 1 - distanceToNext / zone))
}

export interface IndicatorGeometry {
  top: number
  height: number
  index: number
}

export const indicatorGeometry = (
  { index, progress }: SectionProgress,
  pitch: number,
  size: number,
  stretch = true
): IndicatorGeometry => {
  const base = index * pitch
  if (!stretch) {
    const settled = progress >= 0.5 ? index + 1 : index
    return { top: settled * pitch, height: size, index: settled }
  }
  if (progress <= 0.5) {
    return { top: base, height: size + pitch * (progress / 0.5), index }
  }
  const shift = pitch * ((progress - 0.5) / 0.5)
  return { top: base + shift, height: size + pitch - shift, index: index + 1 }
}
