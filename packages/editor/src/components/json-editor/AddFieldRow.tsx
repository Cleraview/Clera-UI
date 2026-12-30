import { useEffect, useRef, useState } from 'react'
import { FiCheck, FiPlus, FiX } from 'react-icons/fi'
import { Button } from '@ui/components/button'
import {
  BaseComboBox,
  ComboBoxItem,
} from '@ui/components/form/combobox/BaseComboBox'
import { JsonTypeBadge } from './JsonTypeBadge'
import { TypePicker } from './TypePicker'
import { useEditor } from '@editor/contexts/playground-editor/EditorContext'
import {
  blankFor,
  setIn,
  type KnownField,
  type Path,
} from '@editor/utils/playground/playgroundFields'
import { JSON_TYPE_LABELS, blankOfType, type JsonType } from './_utils/json'
import { addFieldLabel } from './_utils/addFieldLabel'
import { keyTypes } from './_utils/keyTypes'
import { jsonEditorStyles } from './styles'

interface AddFieldRowProps {
  path: Path
  known: KnownField[]
  present: string[]
  isRecord: boolean
}

interface PendingField {
  key: string
  types: JsonType[]
  type: JsonType
}

export const AddFieldRow = ({
  path,
  known,
  present,
  isRecord,
}: AddFieldRowProps) => {
  const { rules, fields, setDraft } = useEditor()
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [pending, setPending] = useState<PendingField | null>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const shouldRefocus = useRef(false)
  const label = addFieldLabel(path)

  useEffect(() => {
    if (open || pending || !shouldRefocus.current) return
    shouldRefocus.current = false
    buttonRef.current?.focus()
  }, [open, pending])

  const finish = () => {
    shouldRefocus.current = true
    setOpen(false)
    setSearch('')
  }
  const isStrict = isRecord && rules.strictKeys && rules.keys.length > 0
  const suggestions = [
    ...new Set([
      ...known.map(field => field.key),
      ...(isRecord ? rules.keys : []),
    ]),
  ].filter(key => !present.includes(key))
  const newKey = search.trim()
  const canCreate =
    !isStrict &&
    newKey.length > 0 &&
    !suggestions.includes(newKey) &&
    !present.includes(newKey)

  if (!suggestions.length && isStrict) return null

  const typesFor = (key: string): JsonType[] => keyTypes(rules, known, key)

  const add = (key: string, type: JsonType) => {
    const field = known.find(entry => entry.key === key)
    const config = fields[key]
    const value = config?.options
      ? blankFor(field ?? { key, kind: 'string', sample: undefined }, config)
      : blankOfType(type)
    setDraft(draft => setIn(draft, [...path, key], value))
    shouldRefocus.current = true
    setPending(null)
  }

  const pick = (key: string) => {
    finish()
    const types = typesFor(key)
    if (types.length === 1) add(key, types[0])
    else setPending({ key, types, type: types[0] })
  }

  if (pending)
    return (
      <div className={jsonEditorStyles.addRow}>
        <span className={jsonEditorStyles.pendingKey}>{pending.key}</span>
        <TypePicker
          label={`Type of ${pending.key}`}
          value={pending.type}
          types={pending.types}
          onChange={next => setPending({ ...pending, type: next })}
        />
        <Button
          type="button"
          size="xs"
          icon={<FiCheck className="size-4" />}
          onClick={() => add(pending.key, pending.type)}
        >
          Add {pending.key}
        </Button>
        <Button
          type="button"
          size="xs"
          variant="ghost"
          icon={<FiX className="size-4" />}
          aria-label={`Cancel adding ${pending.key}`}
          onClick={() => {
            shouldRefocus.current = true
            setPending(null)
          }}
        />
      </div>
    )

  if (!open)
    return (
      <div className={jsonEditorStyles.addButtonRow}>
        <span aria-hidden className={jsonEditorStyles.treeSpacer} />
        <Button
          ref={buttonRef}
          type="button"
          size="xs"
          variant="ghost"
          icon={<FiPlus className="size-4" />}
          aria-label={label}
          className={jsonEditorStyles.addButton}
          onClick={() => setOpen(true)}
        >
          Add field
        </Button>
      </div>
    )

  return (
    <BaseComboBox
      label={label}
      inputSize="sm"
      fullWidth
      open={open}
      onOpenChange={next => {
        if (!next) finish()
      }}
      searchValue={search}
      onSearchChange={setSearch}
      emptyMessage={isStrict ? 'No matching keys' : 'Type a key name'}
    >
      {suggestions.map(key => {
        const types = typesFor(key)
        return (
          <ComboBoxItem
            key={key}
            value={key}
            inputSize="sm"
            aria-label={
              types.length === 1
                ? `${key} (${JSON_TYPE_LABELS[types[0]]})`
                : key
            }
            onSelect={() => pick(key)}
          >
            <span className="flex w-full items-center justify-between gap-space-sm">
              <span className="font-mono">{key}</span>
              {types.length === 1 && <JsonTypeBadge type={types[0]} />}
            </span>
          </ComboBoxItem>
        )
      })}
      {canCreate && (
        <ComboBoxItem
          value={newKey}
          inputSize="sm"
          onSelect={() => pick(newKey)}
        >
          Add key &quot;{newKey}&quot;
        </ComboBoxItem>
      )}
    </BaseComboBox>
  )
}
