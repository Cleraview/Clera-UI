import { useEffect, useRef } from 'react'
import type { ViewportSize } from '@/blocks/playground/_utils/viewportSize'
import { clampViewportLength } from '@/blocks/playground/_utils/viewportSize'

export type ResizeEdge = 'right' | 'bottom' | 'corner'

interface UseViewportResizeOptions {
  size: ViewportSize
  zoom: number
  onResize: (size: ViewportSize) => void
}

interface DragStart {
  edge: ResizeEdge
  x: number
  y: number
  size: ViewportSize
}

const CENTERED_WIDTH_FACTOR = 2

export const sizeAfterDrag = (
  start: DragStart,
  clientX: number,
  clientY: number,
  zoom: number
): ViewportSize => {
  const deltaX = ((clientX - start.x) / zoom) * CENTERED_WIDTH_FACTOR
  const deltaY = (clientY - start.y) / zoom
  return {
    width:
      start.edge === 'bottom'
        ? start.size.width
        : clampViewportLength(start.size.width + deltaX),
    height:
      start.edge === 'right'
        ? start.size.height
        : clampViewportLength(start.size.height + deltaY),
  }
}

export const useViewportResize = ({
  size,
  zoom,
  onResize,
}: UseViewportResizeOptions) => {
  const start = useRef<DragStart | null>(null)
  const frame = useRef<number>(undefined)
  const latestResize = useRef(onResize)

  useEffect(() => {
    latestResize.current = onResize
  })

  useEffect(() => () => cancelAnimationFrame(frame.current ?? 0), [])

  const scheduleResize = (next: ViewportSize) => {
    cancelAnimationFrame(frame.current ?? 0)
    frame.current = requestAnimationFrame(() => latestResize.current(next))
  }

  const handleProps = (edge: ResizeEdge) => ({
    onPointerDown: (event: React.PointerEvent<HTMLElement>) => {
      event.preventDefault()
      event.currentTarget.setPointerCapture?.(event.pointerId)
      start.current = { edge, x: event.clientX, y: event.clientY, size }
    },
    onPointerMove: (event: React.PointerEvent<HTMLElement>) => {
      if (!start.current || start.current.edge !== edge) return
      scheduleResize(
        sizeAfterDrag(start.current, event.clientX, event.clientY, zoom)
      )
    },
    onPointerUp: () => {
      start.current = null
    },
    onPointerCancel: () => {
      start.current = null
    },
  })

  return { handleProps }
}
