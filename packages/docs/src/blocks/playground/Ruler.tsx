import React from 'react'
import type { Box } from '@/blocks/playground/_utils/inspectGeometry'
import {
  INSPECT_COLORS,
  RULER_MAJOR_STEP,
  RULER_MINOR_STEP,
  RULER_SIZE,
} from '@/blocks/playground/_utils/inspectStyles'

interface RulerProps {
  axis: 'x' | 'y'
  length: number
  zoom: number
  highlight?: Box
}

const majorMarks = (length: number) =>
  Array.from(
    { length: Math.floor(length / RULER_MAJOR_STEP) + 1 },
    (_, index) => index * RULER_MAJOR_STEP
  )

export const Ruler: React.FC<RulerProps> = ({
  axis,
  length,
  zoom,
  highlight,
}) => {
  const isHorizontal = axis === 'x'
  const direction = isHorizontal ? 'to right' : 'to bottom'
  const minorStep = RULER_MINOR_STEP * zoom
  const majorStep = RULER_MAJOR_STEP * zoom
  const highlightStart = highlight
    ? (isHorizontal ? highlight.x : highlight.y) * zoom
    : 0
  const highlightSize = highlight
    ? (isHorizontal ? highlight.width : highlight.height) * zoom
    : 0
  return (
    <div
      className="absolute top-0 left-0 overflow-hidden text-ds-subtle"
      style={{
        width: isHorizontal ? length * zoom : RULER_SIZE,
        height: isHorizontal ? RULER_SIZE : length * zoom,
        backgroundColor: INSPECT_COLORS.rulerSurface,
        backgroundImage: [
          `repeating-linear-gradient(${direction}, ${INSPECT_COLORS.rulerTick} 0 1px, transparent 1px ${majorStep}px)`,
          `repeating-linear-gradient(${direction}, ${INSPECT_COLORS.rulerTick} 0 1px, transparent 1px ${minorStep}px)`,
        ].join(', '),
        backgroundSize: isHorizontal
          ? `100% ${RULER_SIZE}px, 100% ${RULER_SIZE / 3}px`
          : `${RULER_SIZE}px 100%, ${RULER_SIZE / 3}px 100%`,
        backgroundRepeat: 'no-repeat',
        backgroundPosition: isHorizontal ? 'left bottom' : 'right top',
      }}
    >
      {highlight && (
        <span
          className="absolute z-10 flex items-center justify-center text-[9px] leading-none font-semibold text-ds-default tabular-nums"
          style={{
            writingMode: isHorizontal ? undefined : 'vertical-rl',
            backgroundColor: INSPECT_COLORS.rulerHighlight,
            [isHorizontal ? 'left' : 'top']: highlightStart,
            [isHorizontal ? 'width' : 'height']: highlightSize,
            [isHorizontal ? 'height' : 'width']: RULER_SIZE,
          }}
        >
          {Math.round(highlightSize / zoom)} px
        </span>
      )}
      {majorMarks(length).map(mark => (
        <span
          key={mark}
          className="absolute text-[9px] leading-none tabular-nums"
          style={
            isHorizontal
              ? { left: mark * zoom + 3, top: 2 }
              : {
                  top: mark * zoom + 3,
                  left: 2,
                  writingMode: 'vertical-rl',
                  transform: 'rotate(180deg)',
                }
          }
        >
          {mark}
        </span>
      ))}
    </div>
  )
}
