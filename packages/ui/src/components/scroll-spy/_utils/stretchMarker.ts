import type { ScrollSpyProgress } from '@/hooks/layout/use-scroll-spy'
import type { LinkBox, MarkerBox } from './fillMarker'

const MAX_ZONE = 320
const ZONE_SHARE = 0.4

const readPull = ({ progress, distanceToNext }: ScrollSpyProgress) => {
  if (distanceToNext === null || progress >= 1) return 0
  const travel = distanceToNext / (1 - progress)
  const zone = Math.min(MAX_ZONE, travel * ZONE_SHARE)
  return zone > 0 ? Math.max(0, 1 - distanceToNext / zone) : 0
}

const readEnds = (pull: number, isReducedMotion: boolean) => {
  if (isReducedMotion) return { head: Math.round(pull), tail: Math.round(pull) }
  return { head: Math.min(1, pull * 2), tail: Math.max(0, pull * 2 - 1) }
}

const centerOf = ({ top, height }: LinkBox) => top + height / 2

export const stretchMarker = (
  boxes: LinkBox[],
  progress: ScrollSpyProgress,
  size: number,
  isReducedMotion: boolean
): MarkerBox => {
  const { index } = progress
  const start = centerOf(boxes[index])
  const step = centerOf(boxes[index + 1] ?? boxes[index]) - start
  const { head, tail } = readEnds(readPull(progress), isReducedMotion)
  return {
    index: head === 1 ? index + 1 : index,
    top: start - size / 2 + tail * step,
    height: size + (head - tail) * step,
  }
}
