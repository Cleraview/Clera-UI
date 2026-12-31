import type { AffixSide } from '@/components/affix/types'
import type { ScrollArea } from './readScrollArea'

const TOLERANCE = 1

export const isStuckTo = (
  side: AffixSide,
  rect: { top: number; bottom: number },
  area: ScrollArea,
  offset: number
) => {
  if (side === 'top')
    return (
      area.canScrollUp &&
      rect.top <= area.top + offset + TOLERANCE &&
      rect.bottom > area.top
    )
  return (
    area.canScrollDown &&
    rect.bottom >= area.bottom - offset - TOLERANCE &&
    rect.top < area.bottom
  )
}
