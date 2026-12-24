import type { FC } from 'react'
import { styles } from './styles'

export interface SearchDialogFooterProps {
  summary?: string
}

const HINTS = [
  { keys: ['↑', '↓'], label: 'to navigate' },
  { keys: ['↵'], label: 'to open' },
  { keys: ['esc'], label: 'to close' },
]

export const SearchDialogFooter: FC<SearchDialogFooterProps> = ({
  summary,
}) => (
  <div aria-hidden className={styles.footer}>
    <span className={styles.hints}>
      {HINTS.map(hint => (
        <span key={hint.label}>
          {hint.keys.map(key => (
            <kbd key={key} className={styles.kbd}>
              {key}
            </kbd>
          ))}{' '}
          {hint.label}
        </span>
      ))}
    </span>
    {summary && <span>{summary}</span>}
  </div>
)
