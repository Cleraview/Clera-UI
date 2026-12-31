import type { Scrollport } from './readScrollport'

export const readingShift = (
  lastDistance: number,
  { height, scrollTop, maxScroll }: Scrollport
) => {
  const remaining = Math.max(0, maxScroll - scrollTop)
  const outOfReach = lastDistance - remaining
  const range = Math.min(height, maxScroll)
  if (outOfReach <= 0 || range <= 0) return 0
  return outOfReach * Math.max(0, 1 - remaining / range)
}
