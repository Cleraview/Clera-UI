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
  t: number
}

export const readProgress = (
  tops: number[],
  line: number,
  zone: number
): SectionProgress => {
  let index = 0
  for (let i = 0; i < tops.length; i++) {
    if (tops[i] <= line) index = i
  }
  const next = tops[index + 1]
  if (next === undefined || zone <= 0) return { index, t: 0 }
  const distance = next - line
  const t = distance >= zone ? 0 : 1 - distance / zone
  return { index, t: Math.min(1, Math.max(0, t)) }
}

export interface IndicatorGeometry {
  top: number
  height: number
  index: number
}

export const indicatorGeometry = (
  { index, t }: SectionProgress,
  pitch: number,
  size: number,
  stretch = true
): IndicatorGeometry => {
  const base = index * pitch
  if (!stretch) {
    const settled = t >= 0.5 ? index + 1 : index
    return { top: settled * pitch, height: size, index: settled }
  }
  if (t <= 0.5) {
    return { top: base, height: size + pitch * (t / 0.5), index }
  }
  const shift = pitch * ((t - 0.5) / 0.5)
  return { top: base + shift, height: size + pitch - shift, index: index + 1 }
}
