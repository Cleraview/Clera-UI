import { ZOOM_STEPS } from '@/blocks/playground/_utils/playgroundOptions'

export interface FitBox {
  width: number
  height: number
}

export const DEFAULT_ZOOM = 1

export const ZOOM_LIMITS = {
  min: ZOOM_STEPS[0],
  max: ZOOM_STEPS[ZOOM_STEPS.length - 1],
}

const STEP_TOLERANCE = 0.001

export const clampZoom = (zoom: number) =>
  Math.round(Math.min(ZOOM_LIMITS.max, Math.max(ZOOM_LIMITS.min, zoom)) * 100) /
  100

export const nextZoomStep = (zoom: number) =>
  ZOOM_STEPS.find(step => step > zoom + STEP_TOLERANCE) ?? ZOOM_LIMITS.max

export const previousZoomStep = (zoom: number) =>
  [...ZOOM_STEPS].reverse().find(step => step < zoom - STEP_TOLERANCE) ??
  ZOOM_LIMITS.min

export const fitZoom = (
  available: FitBox,
  content: FitBox,
  maxZoom: number = ZOOM_LIMITS.max
) => {
  const ratio = Math.min(
    maxZoom,
    available.width / content.width,
    available.height / content.height
  )
  return clampZoom(Math.floor(ratio * 100) / 100)
}
