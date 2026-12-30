import { AddFieldRow } from './AddFieldRow'
import { TreeRow } from './TreeRow'
import { useEditor } from '@editor/contexts/playground-editor/EditorContext'
import { getIn, type Path } from '@editor/utils/playground/playgroundFields'
import { addableFields, presentKeys } from './_utils/objectFieldKeys'
import { jsonEditorStyles as styles } from './styles'

interface ObjectFieldsProps {
  path: Path
  siblings: unknown[]
}

export const ObjectFields = ({ path, siblings }: ObjectFieldsProps) => {
  const { draft, fields, isList } = useEditor()
  const present = presentKeys(getIn(draft, path))
  const isRecord = path.length === (isList ? 1 : 0)
  const addable = addableFields(siblings, fields, present)

  return (
    <div className={styles.treeLevel}>
      {present.length === 0 && (
        <p className={styles.treeEmpty}>No fields set.</p>
      )}
      {present.length > 0 && (
        <ul className={styles.treeList}>
          {present.map(key => (
            <TreeRow
              key={key}
              path={path}
              fieldKey={key}
              isRecordLevel={isRecord}
            />
          ))}
        </ul>
      )}
      <AddFieldRow
        path={path}
        known={addable}
        present={present}
        isRecord={isRecord}
      />
    </div>
  )
}
