import { useEffect, useLayoutEffect, useRef } from 'react'
import { clampZoom } from '@/blocks/playground/_utils/zoomLevel'

interface UsePinchZoomOptions {
  stageRef: React.RefObject<HTMLElement | null>
  iframeRef: React.RefObject<HTMLIFrameElement | null>
  frameReadyCount: number
  zoom: number
  onZoom: (zoom: number) => void
}

type GestureEvent = Event & { scale: number }

const WHEEL_ZOOM_SPEED = 0.01
const LISTENER_OPTIONS: AddEventListenerOptions = { passive: false }

const listen = (
  target: EventTarget,
  handlers: Record<string, (event: Event) => void>
) => {
  Object.entries(handlers).forEach(([type, handler]) =>
    target.addEventListener(type, handler, LISTENER_OPTIONS)
  )
  return () =>
    Object.entries(handlers).forEach(([type, handler]) =>
      target.removeEventListener(type, handler, LISTENER_OPTIONS)
    )
}

export const usePinchZoom = ({
  stageRef,
  iframeRef,
  frameReadyCount,
  zoom,
  onZoom,
}: UsePinchZoomOptions) => {
  const targetZoom = useRef(zoom)
  const gestureBase = useRef(zoom)
  const pendingFrame = useRef(0)
  const latestOnZoom = useRef(onZoom)
  const handlers = useRef<Record<string, (event: Event) => void>>({})

  useLayoutEffect(() => {
    latestOnZoom.current = onZoom
  }, [onZoom])

  useLayoutEffect(() => {
    if (!pendingFrame.current) targetZoom.current = zoom
  }, [zoom])

  useEffect(() => {
    const schedule = (nextZoom: number) => {
      targetZoom.current = clampZoom(nextZoom)
      if (pendingFrame.current) return
      pendingFrame.current = requestAnimationFrame(() => {
        pendingFrame.current = 0
        latestOnZoom.current(targetZoom.current)
      })
    }
    handlers.current = {
      wheel: event => {
        const wheel = event as WheelEvent
        if (!wheel.ctrlKey) return
        wheel.preventDefault()
        schedule(
          targetZoom.current * Math.exp(-wheel.deltaY * WHEEL_ZOOM_SPEED)
        )
      },
      gesturestart: event => {
        event.preventDefault()
        gestureBase.current = targetZoom.current
      },
      gesturechange: event => {
        event.preventDefault()
        schedule(gestureBase.current * (event as GestureEvent).scale)
      },
      gestureend: event => event.preventDefault(),
    }
    return () => cancelAnimationFrame(pendingFrame.current)
  }, [])

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    return listen(stage, handlers.current)
  }, [stageRef])

  useEffect(() => {
    const frameWindow = iframeRef.current?.contentDocument?.defaultView
    if (!frameWindow) return
    return listen(frameWindow, handlers.current)
  }, [frameReadyCount, iframeRef])
}
