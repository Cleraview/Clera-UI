import { AddItemButton } from './AddItemButton'
import { TreeRow } from './TreeRow'
import { useEditor } from '@editor/contexts/playground-editor/EditorContext'
import { getIn, type Path } from '@editor/utils/playground/playgroundFields'
import { jsonEditorStyles as styles } from './styles'

export const ArrayFields = ({ path }: { path: Path }) => {
  const { draft } = useEditor()
  const raw = getIn(draft, path)
  const list = Array.isArray(raw) ? raw : []

  return (
    <div className={styles.treeLevel}>
      {list.length === 0 && <p className={styles.treeEmpty}>No items yet.</p>}
      {list.length > 0 && (
        <ul className={styles.treeList}>
          {list.map((_, index) => (
            <TreeRow
              key={index}
              path={path}
              fieldKey={index}
              isRecordLevel={false}
            />
          ))}
        </ul>
      )}
      <AddItemButton path={path} />
    </div>
  )
}
