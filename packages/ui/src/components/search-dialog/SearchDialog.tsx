'use client'

import { useRef, type FC } from 'react'
import Dialog from '@/components/dialog'
import { Command } from '@/components/command'
import { cn } from '@/utils/tailwind'
import { SearchDialogFooter } from './SearchDialogFooter'
import { SearchDialogInput } from './SearchDialogInput'
import { isWaiting, SearchDialogMessages } from './SearchDialogMessages'
import { SearchDialogResults } from './SearchDialogResults'
import { useVisibleViewport } from '@/components/search-dialog/_hooks/useVisibleViewport'
import { styles } from './styles'
import type { SearchDialogGroup, SearchDialogProps } from './types'

const defaultNoResults = (query: string) => `No results for “${query}”`
const defaultResultsLabel = (count: number) =>
  count === 1 ? '1 result' : `${count} results`
const defaultShowAllLabel = (group: SearchDialogGroup) =>
  `Show all ${group.total} ${group.label} results`

export const SearchDialog: FC<SearchDialogProps> = ({
  open,
  onOpenChange,
  query,
  onQueryChange,
  groups,
  onSelect,
  onShowAll,
  status = 'ready',
  onRetry,
  emptyContent,
  label = 'Search',
  placeholder = 'Search',
  closeLabel = 'Cancel',
  partialLabel = 'Searching all content…',
  errorLabel = 'Search could not load.',
  retryLabel = 'Retry',
  noResults = defaultNoResults,
  resultsLabel = defaultResultsLabel,
  showAllLabel = defaultShowAllLabel,
  showHints = true,
  className,
}) => {
  const inputRef = useRef<HTMLInputElement>(null)
  useVisibleViewport(open)
  const typed = query.trim()
  const visible = groups.filter(group => group.results.length)
  const count = visible.reduce(
    (total, group) => total + (group.total ?? group.results.length),
    0
  )

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      title={label}
      hideTitle
      showCloseButton={false}
      size="lg"
      position="top"
      className={cn(styles.dialog, className)}
      onOpenAutoFocus={event => {
        event.preventDefault()
        inputRef.current?.focus({ preventScroll: true })
      }}
    >
      <Command
        label={label}
        shouldFilter={false}
        loop
        withBorder={false}
        className={styles.command}
      >
        <SearchDialogInput
          ref={inputRef}
          query={query}
          onQueryChange={onQueryChange}
          placeholder={placeholder}
          closeLabel={closeLabel}
          onClose={() => onOpenChange(false)}
        />
        <SearchDialogResults
          groups={visible}
          onSelect={onSelect}
          onShowAll={onShowAll}
          showAllLabel={showAllLabel}
          onRetry={status === 'error' ? onRetry : undefined}
          retryLabel={retryLabel}
        />
        <SearchDialogMessages
          query={typed}
          count={count}
          status={status}
          emptyContent={emptyContent}
          partialLabel={partialLabel}
          errorLabel={errorLabel}
          noResults={noResults}
          resultsLabel={resultsLabel}
        />
        {showHints && (
          <SearchDialogFooter
            summary={
              typed && count && !isWaiting(status)
                ? resultsLabel(count)
                : undefined
            }
          />
        )}
      </Command>
    </Dialog>
  )
}
