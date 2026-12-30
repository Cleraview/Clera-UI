import { FiPlus } from 'react-icons/fi'
import { Button } from '@ui/components/button'
import { Dropdown } from '@ui/components/dropdown-menu'
import { JsonTypeBadge } from './JsonTypeBadge'
import { useEditor } from '@editor/contexts/playground-editor/EditorContext'
import {
  kindOf,
  newItem,
  updateList,
  type Path,
} from '@editor/utils/playground/playgroundFields'
import {
  JSON_TYPES,
  blankOfType,
  isJsonType,
  type JsonType,
} from './_utils/json'
import { jsonEditorStyles as styles } from './styles'

const itemOfType = (items: unknown[], type: JsonType) =>
  type === 'object'
    ? newItem(items.filter(item => kindOf(item) === 'object'))
    : blankOfType(type)

export const AddItemButton = ({ path }: { path: Path }) => {
  const { setDraft } = useEditor()

  return (
    <div className={styles.addButtonRow}>
      <span aria-hidden className={styles.treeSpacer} />
      <Dropdown
        align="start"
        width={180}
        items={JSON_TYPES.map(type => ({
          label: <JsonTypeBadge type={type} />,
          value: type,
        }))}
        onSelect={type => {
          if (!isJsonType(type)) return
          setDraft(draft =>
            updateList(draft, path, items => [
              ...items,
              itemOfType(items, type),
            ])
          )
        }}
        trigger={
          <Button
            type="button"
            size="xs"
            variant="ghost"
            icon={<FiPlus className="size-4" />}
            className={styles.addButton}
          >
            Add item
          </Button>
        }
      />
    </div>
  )
}
