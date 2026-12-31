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
  'mb-space-xs text-ds-label-md font-semibold text-ds-default'

export const preferenceSection =
  'flex flex-col gap-space-md border-t border-ds-default pt-space-md'

export const canvasPreview =
  'flex min-h-32 items-center justify-center overflow-x-auto text-ds-default'

export const reloadSpin =
  'motion-safe:animate-[spin_var(--duration-ds-slow)_ease-in-out_1]'
