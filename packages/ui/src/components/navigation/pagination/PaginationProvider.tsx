'use client'

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  type ReactNode,
} from 'react'
import { useControllableState } from '@/hooks/utilities/use-controllable-state'
import type { PaginationSize } from './styles'

export interface PaginationProviderProps {
  totalCount: number
  currentPage?: number
  defaultPage?: number
  onPageChange?: (page: number) => void
  pageSize?: number
  defaultPageSize?: number
  onPageSizeChange?: (pageSize: number) => void
  siblingCount?: number
  disabled?: boolean
  size?: PaginationSize
  getPageHref?: (page: number) => string
  children: ReactNode
}

export interface PaginationState {
  page: number
  pageSize: number
  pageCount: number
  totalCount: number
  siblingCount: number
  disabled: boolean
  size: PaginationSize
  rangeStart: number
  rangeEnd: number
  getPageHref?: (page: number) => string
  setPage: (page: number) => void
  setPageSize: (pageSize: number) => void
}

const PaginationContext = createContext<PaginationState | null>(null)

export const usePaginationState = (component: string) => {
  const context = useContext(PaginationContext)
  if (!context) {
    throw new Error(`${component} must be used inside a PaginationProvider`)
  }
  return context
}

const clampPage = (page: number, pageCount: number) =>
  Math.min(Math.max(1, Math.round(page)), Math.max(1, pageCount))

export const PaginationProvider = ({
  totalCount,
  currentPage,
  defaultPage = 1,
  onPageChange,
  pageSize: pageSizeProp,
  defaultPageSize = 10,
  onPageSizeChange,
  siblingCount = 1,
  disabled = false,
  size = 'md',
  getPageHref,
  children,
}: PaginationProviderProps) => {
  const [page, setPageValue] = useControllableState({
    value: currentPage,
    defaultValue: defaultPage,
    onChange: onPageChange,
  })
  const [pageSize, setPageSizeValue] = useControllableState({
    value: pageSizeProp,
    defaultValue: defaultPageSize,
    onChange: onPageSizeChange,
  })

  const pageCount = Math.max(1, Math.ceil(totalCount / pageSize))

  const setPage = useCallback(
    (next: number) => {
      if (disabled) return
      setPageValue(clampPage(next, pageCount))
    },
    [disabled, pageCount, setPageValue]
  )

  const setPageSize = useCallback(
    (next: number) => {
      if (disabled || next <= 0) return
      const firstItem = (page - 1) * pageSize
      setPageSizeValue(next)
      setPageValue(
        clampPage(
          Math.floor(firstItem / next) + 1,
          Math.ceil(totalCount / next)
        )
      )
    },
    [disabled, page, pageSize, setPageSizeValue, setPageValue, totalCount]
  )

  const value = useMemo<PaginationState>(() => {
    const safePage = clampPage(page, pageCount)
    return {
      page: safePage,
      pageSize,
      pageCount,
      totalCount,
      siblingCount,
      disabled,
      size,
      rangeStart: totalCount === 0 ? 0 : (safePage - 1) * pageSize + 1,
      rangeEnd: Math.min(safePage * pageSize, totalCount),
      getPageHref,
      setPage,
      setPageSize,
    }
  }, [
    page,
    pageSize,
    pageCount,
    totalCount,
    siblingCount,
    disabled,
    size,
    getPageHref,
    setPage,
    setPageSize,
  ])

  return (
    <PaginationContext.Provider value={value}>
      {children}
    </PaginationContext.Provider>
  )
}
