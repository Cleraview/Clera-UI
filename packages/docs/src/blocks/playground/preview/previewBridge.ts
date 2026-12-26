import type { CanvasBackground } from '@/contexts/canvas-preferences/CanvasPreferencesContext'
import type { AccessibilityReport } from '@/blocks/playground/_hooks/useAccessibilityCheck'
import type { PreviewDirection } from '@/blocks/playground/types'

export const PREVIEW_READY_EVENT = 'clera-playground-ready'

export interface PreviewAppearance {
  theme: 'light' | 'dark'
  direction: PreviewDirection
  background: CanvasBackground
  outlines: boolean
}

export interface PreviewActionEvent {
  id?: string
  data?: { name?: string; args?: unknown }
}

export interface PreviewHost {
  onAction: (event: PreviewActionEvent) => void
  onArgs: (args: Record<string, unknown>) => void
}

export interface PreviewApi {
  setArgs: (args: Record<string, unknown>) => void
  setAppearance: (appearance: PreviewAppearance) => void
  runCheck: () => Promise<AccessibilityReport>
  host?: PreviewHost
}

type PreviewWindow = Window & { cleraPlayground?: PreviewApi }

export const previewApiOf = (frameWindow: Window | null | undefined) =>
  (frameWindow as PreviewWindow | null | undefined)?.cleraPlayground

export const registerPreviewApi = (api: PreviewApi) => {
  const previewWindow = window as PreviewWindow
  previewWindow.cleraPlayground = api
  window.frameElement?.dispatchEvent(new Event(PREVIEW_READY_EVENT))
  return () => {
    if (previewWindow.cleraPlayground === api)
      delete previewWindow.cleraPlayground
  }
}

export const isPlaygroundPreview = (search: string) =>
  new URLSearchParams(search).has('clera-playground')
