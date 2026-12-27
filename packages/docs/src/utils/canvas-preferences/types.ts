export const CANVAS_THEME_VALUES = ['light', 'dark', 'system'] as const
export const CANVAS_BACKGROUND_VALUES = [
  'surface',
  'checker',
  'grid',
  'dots',
] as const
export const CANVAS_PADDING_VALUES = ['none', 'compact', 'comfortable'] as const
export const CANVAS_DIRECTION_VALUES = ['ltr', 'rtl'] as const

export type CanvasTheme = (typeof CANVAS_THEME_VALUES)[number]
export type CanvasBackground = (typeof CANVAS_BACKGROUND_VALUES)[number]
export type CanvasPadding = (typeof CANVAS_PADDING_VALUES)[number]
export type CanvasDirection = (typeof CANVAS_DIRECTION_VALUES)[number]

export interface CanvasPreferences {
  theme?: CanvasTheme
  background: CanvasBackground
  padding: CanvasPadding
  direction: CanvasDirection
  outlines: boolean
}

export const DEFAULT_CANVAS_PREFERENCES: CanvasPreferences = {
  theme: undefined,
  background: 'surface',
  padding: 'compact',
  direction: 'ltr',
  outlines: false,
}

export type CanvasOptionValue = boolean | string
export type CanvasOptionValues = Record<string, CanvasOptionValue>

export interface CanvasEntry {
  preferences?: Partial<CanvasPreferences>
  options?: CanvasOptionValues
}

export const CANVAS_STORE_VERSION = 1

export interface CanvasStore {
  version: typeof CANVAS_STORE_VERSION
  applyToAll: boolean
  shared: Partial<CanvasPreferences>
  canvases: Record<string, CanvasEntry>
}

export const EMPTY_CANVAS_STORE: CanvasStore = {
  version: CANVAS_STORE_VERSION,
  applyToAll: false,
  shared: {},
  canvases: {},
}
