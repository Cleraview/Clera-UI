import type { CanvasBackground } from '@/contexts/canvas-preferences/CanvasPreferencesContext'

export type PreviewTheme = 'light' | 'dark' | 'system'
export type PanelTab = 'props' | 'actions' | 'accessibility' | 'code'
export type PreviewToolbarSpot = 'bottom-center' | 'top-end'

export const ZOOM_STEPS = [0.25, 0.33, 0.5, 0.75, 1, 1.25, 1.5, 2]

export const PLAYGROUND_DRAWER_WIDTH = 520

export const PLAYGROUND_PANEL_WIDTH = PLAYGROUND_DRAWER_WIDTH

export const DRAWER_GUTTER = 16

export const ACTION_MERGE_MS = 500

export const DEFAULT_PLAYGROUND_HEIGHT = 520

export const THEMES: { value: PreviewTheme; label: string }[] = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'system', label: 'System' },
]

export const PREVIEW_BACKGROUNDS: { value: CanvasBackground; label: string }[] =
  [
    { value: 'surface', label: 'Surface' },
    { value: 'checker', label: 'Checker' },
    { value: 'grid', label: 'Grid' },
    { value: 'dots', label: 'Dots' },
  ]

export const PANEL_TABS: { id: PanelTab; label: string }[] = [
  { id: 'props', label: 'Props' },
  { id: 'actions', label: 'Actions' },
  { id: 'accessibility', label: 'Accessibility' },
  { id: 'code', label: 'Code' },
]
