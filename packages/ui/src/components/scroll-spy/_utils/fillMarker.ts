import type { ScrollSpyProgress } from '@/hooks/layout/use-scroll-spy'

export interface LinkBox {
  top: number
  height: number
}

export interface MarkerBox extends LinkBox {
  index: number
}

export const fillMarker = (
  boxes: LinkBox[],
  { index, progress }: Pick<ScrollSpyProgress, 'index' | 'progress'>
): MarkerBox => {
  const current = boxes[index]
  const next = boxes[index + 1] ?? current
  const bottom = current.top + current.height
  const nextBottom = next.top + next.height
  return { index, top: 0, height: bottom + progress * (nextBottom - bottom) }
}
