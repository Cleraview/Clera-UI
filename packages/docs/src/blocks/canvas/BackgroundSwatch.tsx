import type React from 'react'
import type { CanvasBackground } from '@/contexts/canvas-preferences/CanvasPreferencesContext'
import { swatchBackground } from '@/blocks/canvas/_utils/canvasBackground'

export const BackgroundSwatch: React.FC<{ background: CanvasBackground }> = ({
  background,
}) => (
  <span
    className="block size-4 rounded-sm border border-ds-default"
    style={swatchBackground(background)}
  />
)
