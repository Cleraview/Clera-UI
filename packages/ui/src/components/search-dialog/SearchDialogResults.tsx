import type { FC } from 'react'
import { FiArrowRight, FiRefreshCw } from 'react-icons/fi'
import { CommandGroup, CommandItem, CommandList } from '@/components/command'
import { SearchDialogResultItem } from './SearchDialogResultItem'
import { styles } from './styles'
import type {
  SearchDialogGroup,
  SearchDialogResult,
  SearchDialogTreePosition,
} from './types'

export interface SearchDialogResultsProps {
  groups: SearchDialogGroup[]
  onSelect: (result: SearchDialogResult) => void
  onShowAll?: (groupId: string) => void
  showAllLabel: (group: SearchDialogGroup) => string
  onRetry?: () => void
  retryLabel: string
}

const treeOf = (
  results: SearchDialogResult[],
  index: number
): SearchDialogTreePosition | undefined => {
  const nextNested = Boolean(results[index + 1]?.nested)
  if (results[index].nested) return nextNested ? 'middle' : 'last'
  return nextNested ? 'parent' : undefined
}

const hasMore = (group: SearchDialogGroup) =>
  group.total !== undefined && group.total > group.results.length

export const SearchDialogResults: FC<SearchDialogResultsProps> = ({
  groups,
  onSelect,
  onShowAll,
  showAllLabel,
  onRetry,
  retryLabel,
}) => (
  <CommandList hidden={!groups.length && !onRetry} className={styles.list}>
    {groups.map(group => (
      <CommandGroup
        key={group.id}
        heading={group.label}
        className={styles.group}
      >
        {group.results.map((result, index) => (
          <SearchDialogResultItem
            key={result.id}
            result={result}
            onSelect={onSelect}
            tree={treeOf(group.results, index)}
          />
        ))}
        {onShowAll && hasMore(group) && (
          <CommandItem
            value={`show-all:${group.id}`}
            isSelected={false}
            className={styles.showAll}
            onSelect={() => onShowAll(group.id)}
          >
            {showAllLabel(group)}
            <FiArrowRight aria-hidden className="ml-space-xs size-4" />
          </CommandItem>
        )}
      </CommandGroup>
    ))}
    {onRetry && (
      <CommandItem
        value="search-retry"
        isSelected={false}
        className={styles.retry}
        onSelect={onRetry}
      >
        <FiRefreshCw aria-hidden className="mr-space-xs size-3.5" />
        {retryLabel}
      </CommandItem>
    )}
  </CommandList>
)
