import type { FC } from 'react'
import { CommandItem } from '@/components/command'
import { cn } from '@/utils/tailwind'
import { HighlightedText } from './HighlightedText'
import { styles } from './styles'
import type { SearchDialogResult, SearchDialogTreePosition } from './types'

export interface SearchDialogResultItemProps {
  result: SearchDialogResult
  onSelect: (result: SearchDialogResult) => void
  tree?: SearchDialogTreePosition
}

const treeLine = (tree: SearchDialogTreePosition, align: 'top' | 'center') => {
  if (tree === 'parent') return styles.tree.stem[align]
  if (tree === 'middle') return styles.tree.middle
  return styles.tree.last[align]
}

export const SearchDialogResultItem: FC<SearchDialogResultItemProps> = ({
  result,
  onSelect,
  tree,
}) => {
  const align = result.excerpt ? 'top' : 'center'
  return (
    <CommandItem
      value={result.id}
      isSelected={false}
      className={cn(styles.item, styles.itemAlign[align])}
      onSelect={() => onSelect(result)}
    >
      {tree && (
        <span
          aria-hidden
          className={cn(styles.tree.base, treeLine(tree, align))}
        />
      )}
      {result.nested && <span aria-hidden className={styles.gutter} />}
      {result.icon && (
        <span
          aria-hidden
          className={cn(styles.icon, result.excerpt && styles.iconTop)}
        >
          {result.icon}
        </span>
      )}
      <span className={styles.body}>
        <span className={styles.titleRow}>
          <HighlightedText
            text={result.title}
            ranges={result.titleMatches}
            className={styles.title}
          />
          {result.badge && <span className={styles.badge}>{result.badge}</span>}
          {result.subtitle && (
            <HighlightedText
              text={result.subtitle}
              ranges={result.subtitleMatches}
              className={styles.subtitle}
            />
          )}
        </span>
        {result.excerpt && (
          <HighlightedText
            text={result.excerpt}
            ranges={result.excerptMatches}
            className={styles.excerpt}
          />
        )}
      </span>
    </CommandItem>
  )
}
