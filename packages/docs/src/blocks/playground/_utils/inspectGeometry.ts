export interface Box {
  x: number
  y: number
  width: number
  height: number
}

export interface Edges {
  top: number
  right: number
  bottom: number
  left: number
}

export interface DistanceLine {
  x1: number
  y1: number
  x2: number
  y2: number
  value: number
}

interface RectLike {
  left: number
  top: number
  width: number
  height: number
}

interface FrameOrigin {
  rect: RectLike
  borderLeft: number
  borderTop: number
  zoom: number
}

type EdgeStyle = Record<string, string>

const right = (box: Box) => box.x + box.width
const bottom = (box: Box) => box.y + box.height
const centerOf = (start: number, end: number) => (start + end) / 2

export const toFrameBox = (rect: RectLike, origin: FrameOrigin): Box => ({
  x: (rect.left - origin.rect.left) / origin.zoom - origin.borderLeft,
  y: (rect.top - origin.rect.top) / origin.zoom - origin.borderTop,
  width: rect.width / origin.zoom,
  height: rect.height / origin.zoom,
})

export const readEdges = (
  style: EdgeStyle,
  property: 'padding' | 'margin'
): Edges => {
  const read = (side: string) =>
    parseFloat(style[`${property}${side}`] ?? '0') || 0
  return {
    top: read('Top'),
    right: read('Right'),
    bottom: read('Bottom'),
    left: read('Left'),
  }
}

const hasArea = (box: Box) => box.width > 0 && box.height > 0

export const paddingRegions = (box: Box, padding: Edges): Box[] =>
  [
    { x: box.x, y: box.y, width: box.width, height: padding.top },
    {
      x: box.x,
      y: bottom(box) - padding.bottom,
      width: box.width,
      height: padding.bottom,
    },
    {
      x: box.x,
      y: box.y + padding.top,
      width: padding.left,
      height: box.height - padding.top - padding.bottom,
    },
    {
      x: right(box) - padding.right,
      y: box.y + padding.top,
      width: padding.right,
      height: box.height - padding.top - padding.bottom,
    },
  ].filter(hasArea)

export const marginRegions = (box: Box, margin: Edges): Box[] =>
  [
    {
      x: box.x - margin.left,
      y: box.y - margin.top,
      width: box.width + margin.left + margin.right,
      height: margin.top,
    },
    {
      x: box.x - margin.left,
      y: bottom(box),
      width: box.width + margin.left + margin.right,
      height: margin.bottom,
    },
    {
      x: box.x - margin.left,
      y: box.y,
      width: margin.left,
      height: box.height,
    },
    { x: right(box), y: box.y, width: margin.right, height: box.height },
  ].filter(hasArea)

export const gapRegions = (children: Box[]): Box[] =>
  children
    .slice(1)
    .flatMap((next, index) => {
      const previous = children[index]
      if (next.x >= right(previous)) {
        const top = Math.min(previous.y, next.y)
        const height = Math.max(bottom(previous), bottom(next)) - top
        return [
          {
            x: right(previous),
            y: top,
            width: next.x - right(previous),
            height,
          },
        ]
      }
      if (next.y >= bottom(previous)) {
        const left = Math.min(previous.x, next.x)
        const width = Math.max(right(previous), right(next)) - left
        return [
          {
            x: left,
            y: bottom(previous),
            width,
            height: next.y - bottom(previous),
          },
        ]
      }
      return []
    })
    .filter(hasArea)

const contains = (outer: Box, inner: Box) =>
  inner.x >= outer.x &&
  inner.y >= outer.y &&
  right(inner) <= right(outer) &&
  bottom(inner) <= bottom(outer)

const line = (
  x1: number,
  y1: number,
  x2: number,
  y2: number
): DistanceLine => ({
  x1,
  y1,
  x2,
  y2,
  value: Math.round(Math.abs(x2 - x1) + Math.abs(y2 - y1)),
})

const insideLines = (outer: Box, inner: Box): DistanceLine[] => {
  const middleX = centerOf(inner.x, right(inner))
  const middleY = centerOf(inner.y, bottom(inner))
  return [
    line(middleX, outer.y, middleX, inner.y),
    line(middleX, bottom(inner), middleX, bottom(outer)),
    line(outer.x, middleY, inner.x, middleY),
    line(right(inner), middleY, right(outer), middleY),
  ].filter(distance => distance.value > 0)
}

const overlapCenter = (
  startA: number,
  endA: number,
  startB: number,
  endB: number
) => {
  const start = Math.max(startA, startB)
  const end = Math.min(endA, endB)
  return start <= end ? centerOf(start, end) : centerOf(startA, endA)
}

const apartLines = (from: Box, to: Box): DistanceLine[] => {
  const lines: DistanceLine[] = []
  const middleY = overlapCenter(from.y, bottom(from), to.y, bottom(to))
  const middleX = overlapCenter(from.x, right(from), to.x, right(to))
  if (to.x >= right(from)) lines.push(line(right(from), middleY, to.x, middleY))
  if (right(to) <= from.x) lines.push(line(right(to), middleY, from.x, middleY))
  if (to.y >= bottom(from))
    lines.push(line(middleX, bottom(from), middleX, to.y))
  if (bottom(to) <= from.y)
    lines.push(line(middleX, bottom(to), middleX, from.y))
  return lines
}

export const distanceLines = (from: Box, to: Box): DistanceLine[] => {
  if (contains(to, from)) return insideLines(to, from)
  if (contains(from, to)) return insideLines(from, to)
  return apartLines(from, to)
}

export const formatSize = (box: Box) =>
  `${Math.round(box.width)} × ${Math.round(box.height)}`
