import { useMemo } from 'react'

export type PaginationRangeItem = number | 'ellipsis'

const range = (start: number, end: number) =>
  Array.from({ length: end - start + 1 }, (_, index) => index + start)

export const getPaginationRange = (
  pageCount: number,
  currentPage: number,
  siblingCount = 1
): PaginationRangeItem[] => {
  const visibleSlots = siblingCount + 5

  if (pageCount <= visibleSlots) return range(1, pageCount)

  const left = Math.max(currentPage - siblingCount, 1)
  const right = Math.min(currentPage + siblingCount, pageCount)
  const showLeftDots = left > 2
  const showRightDots = right < pageCount - 2
  const edgeCount = 3 + 2 * siblingCount

  if (!showLeftDots && showRightDots) {
    return [...range(1, edgeCount), 'ellipsis', pageCount]
  }

  if (showLeftDots && !showRightDots) {
    return [1, 'ellipsis', ...range(pageCount - edgeCount + 1, pageCount)]
  }

  return [1, 'ellipsis', ...range(left, right), 'ellipsis', pageCount]
}

export const usePaginationRange = (
  pageCount: number,
  currentPage: number,
  siblingCount = 1
) =>
  useMemo(
    () => getPaginationRange(pageCount, currentPage, siblingCount),
    [pageCount, currentPage, siblingCount]
  )
