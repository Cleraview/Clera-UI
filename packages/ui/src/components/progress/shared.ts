export const clampValue = (value: number, max: number) =>
  Math.min(Math.max(value, 0), max)

export const defaultFormat = (value: number, max: number) =>
  `${Math.round((value / max) * 100)}%`

export const resolveProgress = (value: number | null, max: number) => {
  const safeMax = max > 0 ? max : 100
  const indeterminate = value === null || Number.isNaN(value)
  const current = indeterminate ? 0 : clampValue(value, safeMax)
  return {
    safeMax,
    indeterminate,
    current,
    percent: (current / safeMax) * 100,
  }
}

export const strokeVariants = {
  primary: 'stroke-(--background-color-ds-primary-bold)',
  success: 'stroke-(--background-color-ds-success-bold)',
  info: 'stroke-(--background-color-ds-info-bold)',
  warning: 'stroke-(--background-color-ds-warning-bold)',
  destructive: 'stroke-(--background-color-ds-destructive-bold)',
  neutral: 'stroke-(--background-color-ds-neutral-bold)',
} as const

export type StrokeVariant = keyof typeof strokeVariants
