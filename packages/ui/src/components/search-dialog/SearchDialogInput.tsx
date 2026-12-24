import { forwardRef } from 'react'
import { CommandInput } from '@/components/command'
import { styles } from './styles'

export interface SearchDialogInputProps {
  query: string
  onQueryChange: (query: string) => void
  placeholder: string
  onClose: () => void
  closeLabel: string
}

export const SearchDialogInput = forwardRef<
  HTMLInputElement,
  SearchDialogInputProps
>(({ query, onQueryChange, placeholder, onClose, closeLabel }, ref) => (
  <div className={styles.inputRow}>
    <div className="min-w-0 flex-1">
      <CommandInput
        ref={ref}
        value={query}
        onValueChange={onQueryChange}
        placeholder={placeholder}
        className={styles.input}
      />
    </div>
    <kbd aria-hidden className={styles.escape}>
      esc
    </kbd>
    <button type="button" className={styles.close} onClick={onClose}>
      {closeLabel}
    </button>
  </div>
))
SearchDialogInput.displayName = 'SearchDialogInput'
