import { JsonTypeBadge } from './JsonTypeBadge'
import { TypePicker } from './TypePicker'
import { useEditor } from '@editor/contexts/playground-editor/EditorContext'
import { setIn, type Path } from '@editor/utils/playground/playgroundFields'
import {
  convertToType,
  isJsonType,
  jsonTypeOf,
  typesForKey,
} from './_utils/json'

interface FieldTypeControlProps {
  path: Path
  fieldKey: string
  value: unknown
  isRecordLevel: boolean
}

export const FieldTypeControl = ({
  path,
  fieldKey,
  value,
  isRecordLevel,
}: FieldTypeControlProps) => {
  const { rules, fields, setDraft } = useEditor()
  const valueType = jsonTypeOf(value)
  const types = isRecordLevel ? typesForKey(rules, fieldKey) : undefined
  const canSwitch =
    types !== undefined &&
    types.length > 1 &&
    !fields[fieldKey]?.readOnly &&
    !fields[fieldKey]?.options &&
    (isJsonType(valueType) || valueType === 'empty')

  if (!canSwitch) return <JsonTypeBadge type={valueType} />

  return (
    <TypePicker
      label={`Type of ${fieldKey}`}
      value={valueType}
      types={types}
      onChange={next =>
        setDraft(draft => setIn(draft, path, convertToType(value, next)))
      }
    />
  )
}
