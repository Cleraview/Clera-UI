import { useCallback, useLayoutEffect, useRef } from 'react'
import { fitZoom } from '@/blocks/playground/_utils/zoomLevel'

interface UseFitZoomOptions {
  stageRef: React.RefObject<HTMLElement | null>
  contentRef: React.RefObject<HTMLElement | null>
  autoFitKey: string | null
  zoom: number
  onZoom: (zoom: number) => void
}

const HANDLE_ALLOWANCE = 32
const AUTO_FIT_MAX_ZOOM = 1

const pixels = (value: string) => Number.parseFloat(value) || 0

const availableSpace = (stage: HTMLElement, content: HTMLElement) => {
  const style = getComputedStyle(stage)
  const contentTop =
    content.getBoundingClientRect().top -
    stage.getBoundingClientRect().top +
    stage.scrollTop
  return {
    width:
      stage.clientWidth -
      pixels(style.paddingLeft) -
      pixels(style.paddingRight) -
      HANDLE_ALLOWANCE * 2,
    height:
      stage.clientHeight -
      contentTop -
      pixels(style.paddingBottom) -
      HANDLE_ALLOWANCE,
  }
}

export const useFitZoom = ({
  stageRef,
  contentRef,
  autoFitKey,
  zoom,
  onZoom,
}: UseFitZoomOptions) => {
  const fittedKey = useRef<string | null>(null)
  const latestZoom = useRef(zoom)

  useLayoutEffect(() => {
    latestZoom.current = zoom
  }, [zoom])

  const fit = useCallback(
    (maxZoom?: number) => {
      const stage = stageRef.current
      const content = contentRef.current
      if (!stage || !content) return
      const rect = content.getBoundingClientRect()
      if (rect.width === 0 || rect.height === 0) return
      const currentZoom = latestZoom.current
      const natural = {
        width: rect.width / currentZoom,
        height: rect.height / currentZoom,
      }
      const nextZoom = fitZoom(availableSpace(stage, content), natural, maxZoom)
      if (nextZoom !== currentZoom) onZoom(nextZoom)
    },
    [contentRef, onZoom, stageRef]
  )

  useLayoutEffect(() => {
    if (!autoFitKey) {
      fittedKey.current = null
      return
    }
    if (fittedKey.current === autoFitKey) return
    fittedKey.current = autoFitKey
    fit(AUTO_FIT_MAX_ZOOM)
  }, [autoFitKey, fit])

  return useCallback(() => fit(), [fit])
}
