import { useRef, useState } from 'react'
import {
  moveHandle,
  type BezierHandle,
  type BezierPoints,
} from '@/components/bezier-editor/_utils/cubicBezier'
import {
  fitPlotSize,
  fromPlot,
  plotFrame,
  type FittedPlotSize,
  type PlotFrame,
  type PlotSize,
} from '@/components/bezier-editor/_utils/bezierGeometry'

interface PlotLayout {
  frame: PlotFrame
  size: PlotSize
}

interface UseHandleDragOptions {
  svgRef: React.RefObject<SVGSVGElement | null>
  points: BezierPoints
  size: FittedPlotSize
  onDraft: (points: BezierPoints) => void
  onCommit: (points: BezierPoints) => void
}

export const useHandleDrag = ({
  svgRef,
  points,
  size,
  onDraft,
  onCommit,
}: UseHandleDragOptions) => {
  const [dragLayout, setDragLayout] = useState<PlotLayout | null>(null)
  const activeHandle = useRef<BezierHandle | null>(null)
  const plotSize = dragLayout?.size ?? fitPlotSize(points, size)
  const frame = dragLayout?.frame ?? plotFrame(points, plotSize)

  const pointsAt = (
    handle: BezierHandle,
    event: React.PointerEvent,
    layout: PlotLayout
  ) => {
    const rect = svgRef.current?.getBoundingClientRect()
    if (!rect || rect.width === 0 || rect.height === 0) return points
    const plotX = (event.clientX - rect.left) * (layout.size.width / rect.width)
    const plotY =
      (event.clientY - rect.top) * (layout.size.height / rect.height)
    const value = fromPlot(layout.frame, plotX, plotY)
    return moveHandle(points, handle, value.x, value.y)
  }

  const endDrag = (handle: BezierHandle, event: React.PointerEvent) => {
    if (activeHandle.current !== handle || !dragLayout) return
    activeHandle.current = null
    const next = pointsAt(handle, event, dragLayout)
    setDragLayout(null)
    onCommit(next)
  }

  const dragProps = (handle: BezierHandle) => ({
    onPointerDown: (event: React.PointerEvent<SVGElement>) => {
      event.preventDefault()
      event.currentTarget.setPointerCapture?.(event.pointerId)
      event.currentTarget.focus()
      activeHandle.current = handle
      setDragLayout({ frame, size: plotSize })
    },
    onPointerMove: (event: React.PointerEvent<SVGElement>) => {
      if (activeHandle.current !== handle || !dragLayout) return
      onDraft(pointsAt(handle, event, dragLayout))
    },
    onPointerUp: (event: React.PointerEvent<SVGElement>) =>
      endDrag(handle, event),
    onPointerCancel: (event: React.PointerEvent<SVGElement>) =>
      endDrag(handle, event),
  })

  return { frame, plotSize, dragProps }
}
