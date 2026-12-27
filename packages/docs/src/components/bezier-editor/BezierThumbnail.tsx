import React from 'react'
import { cn } from '@ui/utils/tailwind'
import type { BezierPoints } from '@/components/bezier-editor/_utils/cubicBezier'
import {
  curvePath,
  plotFrame,
  toPlot,
} from '@/components/bezier-editor/_utils/bezierGeometry'
import {
  accentStroke,
  curveStroke,
  guideStroke,
  THUMBNAIL_SIZE,
} from '@/components/bezier-editor/styles'

export const BezierThumbnail: React.FC<{
  points: BezierPoints
  isHighlighted?: boolean
  className?: string
}> = ({ points, isHighlighted = false, className }) => {
  const frame = plotFrame(points, THUMBNAIL_SIZE)
  const origin = toPlot(frame, 0, 0)
  const corner = toPlot(frame, 1, 1)
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox={`0 0 ${THUMBNAIL_SIZE.width} ${THUMBNAIL_SIZE.height}`}
      className={cn('size-10 shrink-0', className)}
    >
      <rect
        x={origin.x}
        y={corner.y}
        width={corner.x - origin.x}
        height={origin.y - corner.y}
        fill="none"
        stroke="currentColor"
        strokeWidth={0.75}
        className={guideStroke}
      />
      <path
        d={curvePath(frame, points)}
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        className={isHighlighted ? accentStroke : curveStroke}
      />
    </svg>
  )
}
