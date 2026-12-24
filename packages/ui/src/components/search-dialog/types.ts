import type { ReactNode } from 'react'

export type TextRange = [number, number]

export type SearchDialogTreePosition = 'parent' | 'middle' | 'last'

export interface SearchDialogResult {
  id: string
  title: string
  titleMatches?: TextRange[]
  subtitle?: string
  subtitleMatches?: TextRange[]
  excerpt?: string
  excerptMatches?: TextRange[]
  icon?: ReactNode
  badge?: ReactNode
  nested?: boolean
}

export interface SearchDialogGroup {
  id: string
  label: string
  results: SearchDialogResult[]
  total?: number
}

export type SearchDialogStatus =
  | 'idle'
  | 'loading'
  | 'partial'
  | 'ready'
  | 'error'

export interface SearchDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  query: string
  onQueryChange: (query: string) => void
  groups: SearchDialogGroup[]
  onSelect: (result: SearchDialogResult) => void
  onShowAll?: (groupId: string) => void
  status?: SearchDialogStatus
  onRetry?: () => void
  emptyContent?: ReactNode
  label?: string
  placeholder?: string
  closeLabel?: string
  partialLabel?: string
  errorLabel?: string
  retryLabel?: string
  noResults?: (query: string) => ReactNode
  resultsLabel?: (count: number) => string
  showAllLabel?: (group: SearchDialogGroup) => string
  showHints?: boolean
  className?: string
}
