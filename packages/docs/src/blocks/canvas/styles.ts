import type { CanvasPadding } from '@/contexts/canvas-preferences/CanvasPreferencesContext'

export const canvasPadding: Record<CanvasPadding, string> = {
  none: 'p-0',
  compact: 'p-space-sm',
  comfortable: 'p-space-2xl',
}

export const canvasOutlines =
  '**:outline-1 **:outline-solid **:-outline-offset-1 **:outline-(--border-color-ds-accent-blue)'

export const preferencesTrigger =
  'font-semibold hover:bg-ds-neutral-hovered data-[state=open]:bg-ds-selected data-[state=open]:text-ds-selected'

export const preferenceHeading =
  'mb-space-xs text-label-md font-semibold text-ds-default'
