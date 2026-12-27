import React, { useRef, useState } from 'react'
import { cn } from '@ui/utils/tailwind'
import {
  handlePoint,
  nudgeHandle,
  type BezierHandle,
  type BezierPoints,
} from '@/components/bezier-editor/_utils/cubicBezier'
import {
  curvePath,
  toPlot,
  type PlotFrame,
} from '@/components/bezier-editor/_utils/bezierGeometry'
import { handleKeyDelta } from '@/components/bezier-editor/_utils/handleKeys'
import { useHandleDrag } from '@/components/bezier-editor/_hooks/useHandleDrag'
import type { PlaybackPhase } from '@/components/bezier-editor/_hooks/usePlayback'
import {
  accentStroke,
  CURVE_SIZE,
  curveStroke,
  focusStroke,
  GRID_DIVISIONS,
  gridStroke,
  guideStroke,
  handleFill,
  PLAYBACK_DURATION_MS,
} from '@/components/bezier-editor/styles'

export interface BezierCurveProps {
  points: BezierPoints
  timing: string
  playback: PlaybackPhase
  onDraft: (points: BezierPoints) => void
  onCommit: (points: BezierPoints) => void
}

const HANDLES: {
  handle: BezierHandle
  label: string
  anchor: [number, number]
}[] = [
  { handle: 'start', label: 'Start handle', anchor: [0, 0] },
  { handle: 'end', label: 'End handle', anchor: [1, 1] },
]

const GRID_STEPS = Array.from(
  { length: GRID_DIVISIONS - 1 },
  (_, index) => (index + 1) / GRID_DIVISIONS
)

const Grid: React.FC<{ frame: PlotFrame }> = ({ frame }) => {
  const origin = toPlot(frame, 0, 0)
  const corner = toPlot(frame, 1, 1)
  return (
    <g fill="none" stroke="currentColor">
      <g strokeWidth={0.75} className={gridStroke}>
        {GRID_STEPS.map(step => {
          const point = toPlot(frame, step, step)
          return (
            <React.Fragment key={step}>
              <line x1={point.x} y1={corner.y} x2={point.x} y2={origin.y} />
              <line x1={origin.x} y1={point.y} x2={corner.x} y2={point.y} />
            </React.Fragment>
          )
        })}
      </g>
      <g className={guideStroke}>
        <rect
          x={origin.x}
          y={corner.y}
          width={corner.x - origin.x}
          height={origin.y - corner.y}
        />
        <line x1={origin.x} y1={origin.y} x2={corner.x} y2={corner.y} />
      </g>
    </g>
  )
}

const transitionOf = (phase: PlaybackPhase, timing: string) =>
  phase === 'play' ? `transform ${PLAYBACK_DURATION_MS}ms ${timing}` : 'none'

const TAG = { gap: 6, width: 14, height: 12 }

const ProgressTag: React.FC<{
  frame: PlotFrame
  phase: PlaybackPhase
  timing: string
}> = ({ frame, phase, timing }) => {
  const corner = toPlot(frame, 1, 1)
  const origin = toPlot(frame, 0, 0)
  const left = corner.x + TAG.gap
  const half = TAG.height / 2
  const tagPoints = [
    `${left},${origin.y}`,
    `${left + half},${origin.y - half}`,
    `${left + TAG.width},${origin.y - half}`,
    `${left + TAG.width},${origin.y + half}`,
    `${left + half},${origin.y + half}`,
  ].join(' ')
  const style = {
    transform: `translateY(${phase === 'play' ? -frame.scale : 0}px)`,
    transition: transitionOf(phase, timing),
  }
  return (
    <g style={style} className="motion-reduce:transition-none!">
      <line
        x1={origin.x}
        y1={origin.y}
        x2={corner.x}
        y2={origin.y}
        stroke="currentColor"
        strokeDasharray="2 3"
        className={cn(accentStroke, phase === 'idle' && 'opacity-0')}
      />
      <polygon
        points={tagPoints}
        fill="currentColor"
        className={accentStroke}
      />
    </g>
  )
}

const Anchor: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <circle cx={x} cy={y} r={4} fill="currentColor" className={handleFill} />
)

export const BezierCurve: React.FC<BezierCurveProps> = ({
  points,
  timing,
  playback,
  onDraft,
  onCommit,
}) => {
  const svgRef = useRef<SVGSVGElement>(null)
  const [focusedHandle, setFocusedHandle] = useState<BezierHandle | null>(null)
  const { frame, plotSize, dragProps } = useHandleDrag({
    svgRef,
    points,
    size: CURVE_SIZE,
    onDraft,
    onCommit,
  })

  const onKeyDown = (handle: BezierHandle, event: React.KeyboardEvent) => {
    const delta = handleKeyDelta(event.key, event.shiftKey)
    if (!delta) return
    event.preventDefault()
    const next = nudgeHandle(points, handle, delta.x, delta.y)
    onDraft(next)
    onCommit(next)
  }

  return (
    <svg
      ref={svgRef}
      role="group"
      aria-label="Curve editor. Use arrow keys on a handle to move it, hold Shift for bigger steps."
      viewBox={`0 0 ${plotSize.width} ${plotSize.height}`}
      className="block h-auto w-full touch-none overflow-visible select-none"
    >
      <Grid frame={frame} />
      <ProgressTag frame={frame} phase={playback} timing={timing} />
      <g className={accentStroke} stroke="currentColor" strokeWidth={2}>
        {HANDLES.map(({ handle, anchor }) => {
          const from = toPlot(frame, anchor[0], anchor[1])
          const point = handlePoint(points, handle)
          const to = toPlot(frame, point.x, point.y)
          return (
            <line
              key={`arm-${handle}`}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
            />
          )
        })}
      </g>
      <path
        d={curvePath(frame, points)}
        fill="none"
        stroke="currentColor"
        strokeWidth={3}
        strokeLinecap="round"
        className={curveStroke}
      />
      {HANDLES.map(({ handle, anchor }) => {
        const position = toPlot(frame, anchor[0], anchor[1])
        return (
          <g key={`anchor-${handle}`}>
            <Anchor x={position.x} y={position.y} />
            <circle
              cx={position.x}
              cy={position.y}
              r={4}
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              className={accentStroke}
            />
          </g>
        )
      })}
      {HANDLES.map(({ handle, label }) => {
        const point = handlePoint(points, handle)
        const position = toPlot(frame, point.x, point.y)
        return (
          <g key={handle}>
            {focusedHandle === handle && (
              <circle
                cx={position.x}
                cy={position.y}
                r={10}
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                className={focusStroke}
              />
            )}
            <circle
              cx={position.x}
              cy={position.y}
              r={6}
              fill="currentColor"
              className={cn(accentStroke, 'pointer-events-none')}
            />
            <circle
              role="slider"
              tabIndex={0}
              aria-label={label}
              aria-roledescription="2D slider"
              aria-valuemin={0}
              aria-valuemax={1}
              aria-valuenow={point.x}
              aria-valuetext={`x ${point.x}, y ${point.y}`}
              cx={position.x}
              cy={position.y}
              r={12}
              fill="transparent"
              className="cursor-grab outline-none active:cursor-grabbing"
              onFocus={() => setFocusedHandle(handle)}
              onBlur={() => setFocusedHandle(null)}
              onKeyDown={event => onKeyDown(handle, event)}
              {...dragProps(handle)}
            />
          </g>
        )
      })}
    </svg>
  )
}
