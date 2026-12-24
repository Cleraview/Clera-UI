import type { FC, ReactNode } from 'react'
import { styles } from './styles'
import type { SearchDialogStatus } from './types'

export interface SearchDialogMessagesProps {
  query: string
  count: number
  status: SearchDialogStatus
  emptyContent?: ReactNode
  partialLabel: string
  errorLabel: string
  noResults: (query: string) => ReactNode
  resultsLabel: (count: number) => string
}

export const isWaiting = (status: SearchDialogStatus) =>
  status === 'loading' || status === 'idle'

export const SearchDialogMessages: FC<SearchDialogMessagesProps> = ({
  query,
  count,
  status,
  emptyContent,
  partialLabel,
  errorLabel,
  noResults,
  resultsLabel,
}) => {
  const waiting = isWaiting(status)
  const searching = Boolean(query) && (waiting ? !count : status === 'partial')
  const empty = Boolean(query) && !count && !waiting && status !== 'error'
  const announcement =
    query && !waiting ? (count ? resultsLabel(count) : noResults(query)) : ''

  return (
    <>
      <div className={styles.status}>
        {!query && !count && emptyContent}
        {searching && <p className={styles.note}>{partialLabel}</p>}
        {empty && <p className={styles.empty}>{noResults(query)}</p>}
        {status === 'error' && <p className={styles.note}>{errorLabel}</p>}
      </div>
      <div role="status" aria-live="polite" className="sr-only">
        {announcement}
      </div>
    </>
  )
}
