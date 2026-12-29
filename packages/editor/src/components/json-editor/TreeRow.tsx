import { useId, useState } from 'react'
import { FiChevronRight, FiX } from 'react-icons/fi'
import { Button } from '@ui/components/button'
import { ArrayFields } from './ArrayFields'
import { FieldTypeControl } from './FieldTypeControl'
import { JsonTypeBadge } from './JsonTypeBadge'
import { ObjectFields } from './ObjectFields'
import { ValueControl } from './ValueControl'
import { cn } from '@ui/utils/tailwind'
import { useEditor } from '@editor/contexts/playground-editor/EditorContext'
import {
  getIn,
  setIn,
  updateList,
  type Path,
} from '@editor/utils/playground/playgroundFields'
import { issuesAt, jsonTypeOf } from './_utils/json'
import { childCountLabel, treeContainerOf } from './_utils/treeContainer'
import { jsonEditorStyles as styles } from './styles'

interface TreeRowProps {
  path: Path
  fieldKey: string | number
  isRecordLevel: boolean
}

const removeAt = (draft: unknown, path: Path, fieldKey: string | number) =>
  typeof fieldKey === 'number'
    ? updateList(draft, path, items =>
        items.filter((_, index) => index !== fieldKey)
      )
    : setIn(draft, [...path, fieldKey], undefined)

export const TreeRow = ({ path, fieldKey, isRecordLevel }: TreeRowProps) => {
  const { draft, fields, issues, setDraft } = useEditor()
  const id = useId()
  const [isExpanded, setIsExpanded] = useState(true)
  const fieldPath = [...path, fieldKey]
  const value = getIn(draft, fieldPath)
  const name = String(fieldKey)
  const config = typeof fieldKey === 'string' ? fields[fieldKey] : undefined
  const container = config?.readOnly
    ? undefined
    : treeContainerOf(value, Boolean(config?.options))
  const messages = issuesAt(issues, fieldPath)
  const errorId = messages.length ? `${id}-error` : undefined
  const childrenId = `${id}-children`

  return (
    <li className={styles.treeItem}>
      <div className={styles.treeRow}>
        {container ? (
          <button
            type="button"
            aria-label={name}
            aria-expanded={isExpanded}
            aria-controls={childrenId}
            onClick={() => setIsExpanded(current => !current)}
            className={styles.treeToggle}
          >
            <FiChevronRight
              aria-hidden
              className={cn(styles.treeChevron, isExpanded && 'rotate-90')}
            />
          </button>
        ) : (
          <span aria-hidden className={styles.treeSpacer} />
        )}
        {typeof fieldKey === 'string' ? (
          <FieldTypeControl
            path={fieldPath}
            fieldKey={fieldKey}
            value={value}
            isRecordLevel={isRecordLevel}
          />
        ) : (
          <JsonTypeBadge type={jsonTypeOf(value)} />
        )}
        {container ? (
          <>
            <span className={styles.treeKey}>{name}</span>
            <span className={styles.treeCount}>{childCountLabel(value)}</span>
          </>
        ) : (
          <>
            <label htmlFor={id} className={styles.treeKey}>
              {name}
            </label>
            <div className={styles.treeValue}>
              <ValueControl
                id={id}
                path={fieldPath}
                fieldKey={typeof fieldKey === 'string' ? fieldKey : undefined}
                value={value}
                label={name}
                errorId={errorId}
              />
            </div>
          </>
        )}
        <Button
          type="button"
          size="xs"
          variant="ghost"
          icon={<FiX className="size-4" />}
          aria-label={
            typeof fieldKey === 'number'
              ? `Remove item ${fieldKey + 1}`
              : `Remove field ${name}`
          }
          onClick={() => setDraft(next => removeAt(next, path, fieldKey))}
        />
      </div>
      {errorId && (
        <ul id={errorId} className={styles.fieldErrors}>
          {messages.map(message => (
            <li key={message}>{message}</li>
          ))}
        </ul>
      )}
      {container && (
        <div
          id={childrenId}
          hidden={!isExpanded}
          className={styles.treeChildren}
        >
          {isExpanded &&
            (container === 'object' ? (
              <ObjectFields path={fieldPath} siblings={[value]} />
            ) : (
              <ArrayFields path={fieldPath} />
            ))}
        </div>
      )}
    </li>
  )
}
