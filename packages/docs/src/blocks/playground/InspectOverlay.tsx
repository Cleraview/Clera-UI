import React from 'react'
import { Ruler } from '@/blocks/playground/Ruler'
import type { InspectorState } from '@/blocks/playground/_hooks/useInspector'
import {
  formatSize,
  type Box,
  type DistanceLine,
} from '@/blocks/playground/_utils/inspectGeometry'
import {
  INSPECT_COLORS,
  RULER_SIZE,
} from '@/blocks/playground/_utils/inspectStyles'

interface InspectOverlayProps {
  state: InspectorState
  zoom: number
  showRulers: boolean
}

const badgeClass =
  'absolute -translate-x-1/2 whitespace-nowrap rounded-sm px-1 text-[10px] leading-4 font-semibold text-ds-inverse tabular-nums'

const isSameBox = (first: Box, second: Box) =>
  first.x === second.x &&
  first.y === second.y &&
  first.width === second.width &&
  first.height === second.height

const scaled = (box: Box, zoom: number) => ({
  left: box.x * zoom,
  top: box.y * zoom,
  width: box.width * zoom,
  height: box.height * zoom,
})

const Region = ({
  box,
  zoom,
  color,
}: {
  box: Box
  zoom: number
  color: string
}) => (
  <span
    className="absolute"
    style={{ ...scaled(box, zoom), backgroundColor: color }}
  />
)

const SizeBadge = ({
  box,
  zoom,
  color,
  side = 'below',
}: {
  box: Box
  zoom: number
  color: string
  side?: 'above' | 'below'
}) => (
  <span
    className={badgeClass}
    style={{
      left: (box.x + box.width / 2) * zoom,
      top:
        side === 'below' ? (box.y + box.height) * zoom + 4 : box.y * zoom - 20,
      backgroundColor: color,
    }}
  >
    {formatSize(box)}
  </span>
)

const Distance = ({ line, zoom }: { line: DistanceLine; zoom: number }) => {
  const isHorizontal = line.y1 === line.y2
  const left = Math.min(line.x1, line.x2) * zoom
  const top = Math.min(line.y1, line.y2) * zoom
  const length = line.value * zoom
  return (
    <>
      <span
        className="absolute"
        style={{
          left,
          top,
          width: isHorizontal ? length : 1,
          height: isHorizontal ? 1 : length,
          backgroundColor: INSPECT_COLORS.distance,
          boxShadow: INSPECT_COLORS.halo,
        }}
      />
      <span
        className={badgeClass}
        style={{
          left: isHorizontal ? left + length / 2 : left,
          top: isHorizontal ? top + 4 : top + length / 2 - 8,
          backgroundColor: INSPECT_COLORS.distance,
        }}
      >
        {line.value}
      </span>
    </>
  )
}

export const InspectOverlay: React.FC<InspectOverlayProps> = ({
  state,
  zoom,
  showRulers,
}) => {
  const { hovered, selected, distances, frameSize } = state
  const isHoveringSelected =
    !!hovered && !!selected && isSameBox(hovered.box, selected)
  return (
    <div
      aria-hidden="true"
      data-testid="inspect-overlay"
      className="pointer-events-none absolute inset-0 z-10 overflow-visible"
      style={{ zoom: 1 / zoom }}
    >
      {hovered && (
        <>
          {hovered.margin.map((box, index) => (
            <Region
              key={`margin-${index}`}
              box={box}
              zoom={zoom}
              color={INSPECT_COLORS.margin}
            />
          ))}
          {[...hovered.padding, ...hovered.gaps].map((box, index) => (
            <Region
              key={`space-${index}`}
              box={box}
              zoom={zoom}
              color={INSPECT_COLORS.padding}
            />
          ))}
          <span
            className="absolute border"
            style={{
              ...scaled(hovered.box, zoom),
              borderColor: INSPECT_COLORS.outline,
              boxShadow: INSPECT_COLORS.halo,
            }}
          />
          {!isHoveringSelected && (
            <SizeBadge
              box={hovered.box}
              zoom={zoom}
              color={INSPECT_COLORS.sizeBadge}
            />
          )}
        </>
      )}
      {selected && (
        <>
          <span
            data-testid="inspect-selected"
            className="absolute border"
            style={{
              ...scaled(selected, zoom),
              borderColor: INSPECT_COLORS.distance,
              boxShadow: INSPECT_COLORS.halo,
            }}
          />
          <SizeBadge
            box={selected}
            zoom={zoom}
            color={INSPECT_COLORS.distance}
            side="above"
          />
        </>
      )}
      {distances.map((line, index) => (
        <Distance key={index} line={line} zoom={zoom} />
      ))}
      {showRulers && (
        <>
          <Ruler
            axis="x"
            length={frameSize.width}
            zoom={zoom}
            highlight={hovered?.box}
          />
          <Ruler
            axis="y"
            length={frameSize.height}
            zoom={zoom}
            highlight={hovered?.box}
          />
          <span
            className="absolute top-0 left-0 flex items-center justify-center text-[8px] leading-none font-semibold text-ds-subtle"
            style={{
              width: RULER_SIZE,
              height: RULER_SIZE,
              backgroundColor: INSPECT_COLORS.rulerSurface,
            }}
          >
            px
          </span>
        </>
      )}
    </div>
  )
}
