import type { CanvasTheme } from '@/contexts/canvas-preferences/CanvasPreferencesContext'

const prefersDark = () =>
  typeof window !== 'undefined' &&
  Boolean(window.matchMedia?.('(prefers-color-scheme: dark)').matches)

export const scopedCanvasTheme = (
  canvasTheme: CanvasTheme | undefined
): 'light' | 'dark' | undefined => {
  if (canvasTheme === undefined) return undefined
  if (canvasTheme === 'system') return prefersDark() ? 'dark' : 'light'
  return canvasTheme
}
