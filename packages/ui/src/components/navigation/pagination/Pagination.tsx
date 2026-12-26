'use client'

import { cn } from '@/utils/tailwind'
import {
  PaginationProvider,
  type PaginationProviderProps,
} from './PaginationProvider'
import { PaginationPages, type PaginationPagesProps } from './PaginationPages'
import { styles } from './styles'

export interface PaginationProps
  extends
    Omit<PaginationProviderProps, 'children'>,
    Omit<PaginationPagesProps, 'size'> {
  hideOnSinglePage?: boolean
}

export const Pagination = ({
  totalCount,
  currentPage,
  defaultPage,
  onPageChange,
  pageSize,
  defaultPageSize = 10,
  onPageSizeChange,
  siblingCount,
  disabled,
  size,
  getPageHref,
  hideOnSinglePage = true,
  className,
  ...pagesProps
}: PaginationProps) => {
  const pageCount = Math.ceil(totalCount / (pageSize ?? defaultPageSize))
  if (hideOnSinglePage && pageCount < 2) return null

  return (
    <PaginationProvider
      totalCount={totalCount}
      currentPage={currentPage}
      defaultPage={defaultPage}
      onPageChange={onPageChange}
      pageSize={pageSize}
      defaultPageSize={defaultPageSize}
      onPageSizeChange={onPageSizeChange}
      siblingCount={siblingCount}
      disabled={disabled}
      size={size}
      getPageHref={getPageHref}
    >
      <PaginationPages
        className={cn(styles.centered, className)}
        {...pagesProps}
      />
    </PaginationProvider>
  )
}
