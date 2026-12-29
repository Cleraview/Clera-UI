import { FiChevronDown } from 'react-icons/fi'
import { Dropdown } from '@ui/components/dropdown-menu'
import { JsonTypeBadge } from './JsonTypeBadge'
import {
  JSON_TYPE_LABELS,
  isJsonType,
  type JsonType,
  type JsonValueType,
} from './_utils/json'
import { jsonEditorStyles } from './styles'

interface TypePickerProps {
  label: string
  value: JsonValueType
  types: readonly JsonType[]
  onChange: (type: JsonType) => void
}

export const TypePicker = ({
  label,
  value,
  types,
  onChange,
}: TypePickerProps) => (
  <Dropdown
    align="start"
    width={160}
    items={types.map(type => ({
      type: 'radio' as const,
      label: JSON_TYPE_LABELS[type],
      value: type,
      checked: type === value,
    }))}
    onSelect={next => {
      if (isJsonType(next) && next !== value) onChange(next)
    }}
    trigger={
      <button
        type="button"
        aria-label={`${label}: ${JSON_TYPE_LABELS[value]}`}
        className={jsonEditorStyles.typePicker}
      >
        <JsonTypeBadge
          type={value}
          icon={<FiChevronDown aria-hidden className="size-3" />}
        />
      </button>
    }
  />
)
