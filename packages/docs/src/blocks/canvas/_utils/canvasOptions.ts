import type {
  CanvasBackground,
  CanvasDirection,
  CanvasPadding,
  CanvasTheme,
} from '@/contexts/canvas-preferences/CanvasPreferencesContext'

export interface CanvasOption<Value extends string> {
  value: Value
  label: string
}

export const THEME_OPTIONS: CanvasOption<CanvasTheme>[] = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'system', label: 'System' },
]

export const BACKGROUND_OPTIONS: CanvasOption<CanvasBackground>[] = [
  { value: 'surface', label: 'Surface' },
  { value: 'checker', label: 'Checker' },
  { value: 'grid', label: 'Grid' },
  { value: 'dots', label: 'Dots' },
]

export const PADDING_OPTIONS: CanvasOption<CanvasPadding>[] = [
  { value: 'none', label: 'None' },
  { value: 'compact', label: 'Compact' },
  { value: 'comfortable', label: 'Comfortable' },
]

export const DIRECTION_OPTIONS: CanvasOption<CanvasDirection>[] = [
  { value: 'ltr', label: 'LTR' },
  { value: 'rtl', label: 'RTL' },
]

export const isOption = <Value extends string>(
  options: CanvasOption<Value>[],
  value: string
): value is Value => options.some(option => option.value === value)
