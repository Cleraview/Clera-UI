import type { ScrollSpyProgress } from '../types'

const TOLERANCE = 2

const findCurrentIndex = (distances: number[], isAtEnd: boolean) => {
  if (isAtEnd) return distances.length - 1
  const reached = distances.map(distance => distance <= TOLERANCE)
  return Math.max(0, reached.lastIndexOf(true))
}

export const measureProgress = (
  distances: number[],
  isAtEnd: boolean
): ScrollSpyProgress => {
  const index = findCurrentIndex(distances, isAtEnd)
  const distanceToNext = distances[index + 1] ?? null
  if (distanceToNext === null) return { index, progress: 0, distanceToNext }
  const travelled = Math.max(0, -distances[index])
  return {
    index,
    progress: travelled / (travelled + distanceToNext),
    distanceToNext,
  }
}
