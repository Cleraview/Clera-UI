import { useCallback, useState } from 'react'
import { Input } from '@ui/components/form'
import { ClassSuggestions } from './ClassSuggestions'
import { ClassUnderlines } from './ClassUnderlines'
import { useClassAutocomplete } from './_hooks/useClassAutocomplete'
import { useClassTokens } from './_hooks/useClassTokens'
import { classInputStyles as styles } from './styles'

interface ClassNameInputProps {
  id: string
  value: string
  label?: string
  errorId?: string
  onChange: (value: string) => void
  onBlur?: () => void
}

export const ClassNameInput = ({
  id,
  value,
  label,
  errorId,
  onChange,
  onBlur,
}: ClassNameInputProps) => {
  const getElement = useCallback(
    () => document.getElementById(id) as HTMLInputElement | null,
    [id]
  )
  const [container, setContainer] = useState<HTMLDivElement | null>(null)
  const autocomplete = useClassAutocomplete({ value, onChange, getElement })
  const tokens = useClassTokens(value)
  const warningId = tokens.unknown.length ? `${id}-unknown` : undefined
  const describedBy =
    [errorId, warningId].filter(Boolean).join(' ') || undefined

  return (
    <div className={styles.fieldColumn}>
      <div ref={setContainer} className={styles.field}>
        <Input
          id={id}
          label=""
          inputSize="sm"
          fullWidth
          role="combobox"
          aria-label={label}
          aria-describedby={describedBy}
          aria-invalid={errorId ? true : undefined}
          hasError={errorId !== undefined}
          aria-expanded={autocomplete.hasSuggestions}
          {...autocomplete.ariaProps}
          spellCheck={false}
          value={value}
          onChange={event => {
            tokens.trackCaret(event)
            onChange(event.target.value)
          }}
          onFocus={tokens.trackCaret}
          onKeyDown={autocomplete.onKeyDown}
          onKeyUp={autocomplete.onKeyUp}
          onClick={autocomplete.followCaret}
          onSelect={tokens.trackCaret}
          onBlur={() => {
            autocomplete.close()
            tokens.clearCaret()
            onBlur?.()
          }}
        />
        <ClassUnderlines
          value={value}
          parts={tokens.parts}
          getInput={getElement}
          container={container}
        />
        <ClassSuggestions autocomplete={autocomplete} getElement={getElement} />
      </div>
      {warningId && (
        <ul id={warningId} className={styles.classWarnings}>
          {tokens.unknown.map(className => (
            <li key={className}>{`"${className}" is not a known class`}</li>
          ))}
        </ul>
      )}
    </div>
  )
}
