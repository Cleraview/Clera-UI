import type { PreviewSettings } from '@/blocks/playground/types'
import {
  DEVICE_PRESETS,
  FILL_VIEWPORT,
  VIEWPORT_SIZE_LIMITS,
  type DeviceFrame,
  type DevicePreset,
} from '@/blocks/playground/_utils/devicePresets'

export interface ViewportSize {
  width: number
  height: number
}

export interface SizedViewport extends ViewportSize {
  frame: DeviceFrame
  isLandscape: boolean
  device?: DevicePreset
}

type ViewportSettings = Pick<
  PreviewSettings,
  'viewport' | 'responsiveSize' | 'isLandscape'
>

export const deviceById = (id: string) =>
  DEVICE_PRESETS.find(device => device.id === id)

export const clampViewportLength = (length: number) =>
  Math.round(
    Math.min(
      VIEWPORT_SIZE_LIMITS.max,
      Math.max(VIEWPORT_SIZE_LIMITS.min, length)
    )
  )

export const resolveViewport = ({
  viewport,
  responsiveSize,
  isLandscape,
}: ViewportSettings): SizedViewport | null => {
  if (viewport === FILL_VIEWPORT) return null
  const device = deviceById(viewport)
  if (!device) return { ...responsiveSize, frame: 'none', isLandscape: false }
  return {
    width: isLandscape ? device.height : device.width,
    height: isLandscape ? device.width : device.height,
    frame: device.frame,
    isLandscape,
    device,
  }
}
