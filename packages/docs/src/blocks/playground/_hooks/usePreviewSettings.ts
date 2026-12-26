import { useCallback, useState } from 'react'
import type { PreviewSettings } from '@/blocks/playground/types'
import { DEFAULT_ZOOM } from '@/blocks/playground/_utils/zoomLevel'
import {
  DEFAULT_RESPONSIVE_SIZE,
  FILL_VIEWPORT,
} from '@/blocks/playground/_utils/devicePresets'

export const DEFAULT_PREVIEW_SETTINGS: PreviewSettings = {
  viewport: FILL_VIEWPORT,
  responsiveSize: DEFAULT_RESPONSIVE_SIZE,
  isLandscape: false,
  showDeviceFrame: true,
  zoom: DEFAULT_ZOOM,
  theme: null,
  background: 'surface',
  direction: 'ltr',
  outlines: false,
  isMeasuring: false,
  showRulers: false,
  toolbarSpot: 'bottom-center',
}

export const usePreviewSettings = () => {
  const [settings, setSettings] = useState(DEFAULT_PREVIEW_SETTINGS)
  const updateSettings = useCallback(
    (changes: Partial<PreviewSettings>) =>
      setSettings(current => ({ ...current, ...changes })),
    []
  )
  return { settings, updateSettings }
}
