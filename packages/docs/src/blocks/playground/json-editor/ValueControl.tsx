import { Input, Select, Switch, TagInput } from '@ui/components/form'
import { ArrayFields } from './ArrayFields'
import { ClassNameInput } from '@/blocks/playground/class-input'
import { ObjectFields } from './ObjectFields'
import { cn } from '@ui/utils/tailwind'
import { useEditor } from '@/contexts/playground-editor/EditorContext'
import {
  describeReadOnly,
  isEditableKind,
  isPrimitiveList,
  kindOf,
  resolveOptions,
  setIn,
  type Path,
} from '@/utils/playground/playgroundFields'
import { toNumbers } from '@/blocks/playground/_utils/toNumbers'
import { holdsClasses } from '@/blocks/playground/class-input/_utils/classes'
import { jsonEditorStyles as styles } from './styles'

const ReadOnlyValue = ({ value }: { value: unknown }) => (
  <span className={styles.readOnly}>
    <code className={styles.readOnlyCode}>{describeReadOnly(value)}</code>
    <span className="shrink-0">Edit in code only</span>
  </span>
)

interface ValueControlProps {
  id: string
  path: Path
  fieldKey?: string
  value: unknown
  label: string
  errorId?: string
}

const isNumericList = (value: unknown[]) =>
  value.length > 0 && value.every(item => typeof item === 'number')

export const ValueControl = ({
  id,
  path,
  fieldKey,
  value,
  label,
  errorId,
}: ValueControlProps) => {
  const { name, fields, args, setDraft } = useEditor()
  const config = fieldKey ? fields[fieldKey] : undefined
  const options = resolveOptions(config, args)
  const set = (next: unknown) => setDraft(draft => setIn(draft, path, next))
  const kind = config?.kind ?? kindOf(value)
  const hasError = errorId !== undefined
  const errorProps = {
    'aria-describedby': errorId,
    'aria-invalid': hasError || undefined,
  }

  if (config?.readOnly || !isEditableKind(kindOf(value)))
    return <ReadOnlyValue value={value} />

  if (Array.isArray(value) && (isPrimitiveList(value) || options)) {
    const numeric = isNumericList(value)
    return (
      <TagInput
        id={id}
        label={label}
        hideLabel
        placeholder="Type and press Enter"
        inputSize="sm"
        fullWidth
        hasError={hasError}
        options={options}
        value={value.map(String)}
        validate={
          numeric
            ? tag => !Number.isNaN(Number(tag)) || 'Enter a number'
            : undefined
        }
        onChange={tags => set(numeric ? toNumbers(tags) : tags)}
      />
    )
  }

  if (options)
    return (
      <Select
        id={id}
        label=""
        inputSize="sm"
        fullWidth
        options={options}
        value={value === undefined ? '' : String(value)}
        onChange={set}
      />
    )

  if (Array.isArray(value)) return <ArrayFields path={path} />

  switch (kind) {
    case 'object':
      return <ObjectFields path={path} siblings={[value]} />
    case 'boolean':
      return (
        <Switch id={id} size="sm" checked={Boolean(value)} onChange={set} />
      )
    case 'number':
      return (
        <Input
          id={id}
          label=""
          inputSize="sm"
          fullWidth
          type="number"
          hasError={hasError}
          {...errorProps}
          value={value === undefined ? '' : String(value)}
          onChange={event =>
            set(
              event.target.value === '' ? undefined : Number(event.target.value)
            )
          }
        />
      )
    default: {
      const text = value === undefined || value === null ? '' : String(value)
      if (kind === 'multiline' || text.includes('\n'))
        return (
          <textarea
            id={id}
            value={text}
            rows={Math.min(Math.max(text.split('\n').length, 3), 12)}
            spellCheck={false}
            {...errorProps}
            onChange={event => set(event.target.value)}
            className={cn(styles.multiline, hasError && styles.inputInvalid)}
          />
        )
      if (fieldKey && holdsClasses(name, fieldKey))
        return (
          <ClassNameInput
            id={id}
            label={fieldKey}
            value={text}
            errorId={errorId}
            onChange={set}
          />
        )
      return (
        <Input
          id={id}
          label=""
          inputSize="sm"
          fullWidth
          hasError={hasError}
          {...errorProps}
          value={text}
          onChange={event => set(event.target.value)}
        />
      )
    }
  }
}
