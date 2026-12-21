import { createContext, useContext, useId, useState } from 'react'
import {
  FiArrowDown,
  FiArrowUp,
  FiChevronRight,
  FiPlus,
  FiTrash2,
  FiX,
} from 'react-icons/fi'
import { Button } from '@ui/components/button'
import { Input, Select, Switch, TagInput } from '@ui/components/form'
import { cn } from '@ui/utils/tailwind'
import { focusRingClass } from '../layout'
import {
  blankFor,
  describeReadOnly,
  getIn,
  isEditableKind,
  isPrimitiveList,
  itemTitle,
  kindOf,
  knownFields,
  moveItem,
  newItem,
  resolveOptions,
  setIn,
  updateList,
  type KnownField,
  type Path,
  type PlaygroundFieldConfig,
  type PlaygroundFieldsConfig,
} from '../../utils/playgroundFields'

interface EditorContextValue {
  draft: unknown
  fields: PlaygroundFieldsConfig
  args: Record<string, unknown>
  setDraft: (update: (draft: unknown) => unknown) => void
}

export const EditorContext = createContext<EditorContextValue>({
  draft: undefined,
  fields: {},
  args: {},
  setDraft: () => undefined,
})

const useEditor = () => useContext(EditorContext)

const fieldLabelClass = 'font-mono text-label-sm! font-semibold text-ds-default'

const ReadOnlyValue = ({ value }: { value: unknown }) => (
  <span className="flex min-w-0 items-center gap-space-xs text-label-sm! text-ds-subtle">
    <code className="truncate rounded bg-ds-neutral px-1 font-mono text-ds-default">
      {describeReadOnly(value)}
    </code>
    <span className="shrink-0">Edit in code only</span>
  </span>
)

const toNumbers = (tags: string[]) => tags.map(Number)

interface ValueControlProps {
  id: string
  path: Path
  fieldKey?: string
  value: unknown
  label: string
}

const ValueControl = ({
  id,
  path,
  fieldKey,
  value,
  label,
}: ValueControlProps) => {
  const { fields, args, setDraft } = useEditor()
  const config = fieldKey ? fields[fieldKey] : undefined
  const options = resolveOptions(config, args)
  const set = (next: unknown) => setDraft(draft => setIn(draft, path, next))
  const kind = config?.kind ?? kindOf(value)

  if (config?.readOnly || !isEditableKind(kindOf(value)))
    return <ReadOnlyValue value={value} />

  if (Array.isArray(value) && (isPrimitiveList(value) || options)) {
    const numeric =
      value.length > 0 && value.every(item => typeof item === 'number')
    return (
      <TagInput
        id={id}
        label={label}
        inputSize="sm"
        fullWidth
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

  if (Array.isArray(value)) return <ListEditor path={path} />

  switch (kind) {
    case 'object':
      return (
        <div className="rounded-md border border-ds-default p-space-sm">
          <ObjectFields path={path} siblings={[value]} />
        </div>
      )
    case 'boolean':
      return (
        <Switch
          id={id}
          size="sm"
          className="self-start"
          checked={Boolean(value)}
          onChange={set}
        />
      )
    case 'number':
      return (
        <Input
          id={id}
          label=""
          inputSize="sm"
          fullWidth
          type="number"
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
            onChange={event => set(event.target.value)}
            className={cn(
              'w-full resize-y rounded-md border border-ds-default bg-ds-elevation-surface px-space-sm py-space-xs font-mono text-label-sm! text-ds-default outline-none focus:border-ds-selected'
            )}
          />
        )
      return (
        <Input
          id={id}
          label=""
          inputSize="sm"
          fullWidth
          value={text}
          onChange={event => set(event.target.value)}
        />
      )
    }
  }
}

const FieldRow = ({ path, fieldKey }: { path: Path; fieldKey: string }) => {
  const { draft, setDraft } = useEditor()
  const id = useId()
  const fieldPath = [...path, fieldKey]
  const value = getIn(draft, fieldPath)

  return (
    <div className="flex flex-col gap-space-xs">
      <div className="flex items-center justify-between gap-space-sm">
        <label htmlFor={id} className={fieldLabelClass}>
          {fieldKey}
        </label>
        <Button
          type="button"
          size="xs"
          variant="ghost"
          icon={<FiX className="size-4" />}
          aria-label={`Remove field ${fieldKey}`}
          onClick={() => setDraft(next => setIn(next, fieldPath, undefined))}
        />
      </div>
      <ValueControl
        id={id}
        path={fieldPath}
        fieldKey={fieldKey}
        value={value}
        label={fieldKey}
      />
    </div>
  )
}

const configFields = (fields: PlaygroundFieldsConfig): KnownField[] =>
  Object.entries(fields)
    .filter(([key]) => !key.startsWith('$'))
    .map(([key, config]) => [key, config as PlaygroundFieldConfig] as const)
    .filter(([, config]) => !config.readOnly)
    .map(([key, config]) => ({
      key,
      kind:
        config.kind === 'tags'
          ? ('array' as const)
          : config.kind === 'multiline' || !config.kind
            ? ('string' as const)
            : config.kind,
      sample: undefined,
    }))

interface ObjectFieldsProps {
  path: Path
  siblings: unknown[]
}

export const ObjectFields = ({ path, siblings }: ObjectFieldsProps) => {
  const { draft, fields, setDraft } = useEditor()
  const value = getIn(draft, path)
  const present = Object.keys(
    value && typeof value === 'object' ? (value as object) : {}
  ).filter(key => (value as Record<string, unknown>)[key] !== undefined)
  const known = [...knownFields(siblings), ...configFields(fields)]
  const addable = known
    .filter(
      (field, index) =>
        known.findIndex(other => other.key === field.key) === index
    )
    .filter(field => !present.includes(field.key))
    .filter(field => isEditableKind(field.kind))

  return (
    <div className="flex flex-col gap-space-md">
      {present.length === 0 && (
        <p className="m-0! text-label-sm! text-ds-subtle">No fields set.</p>
      )}
      {present.map(key => (
        <FieldRow key={key} path={path} fieldKey={key} />
      ))}
      {addable.length > 0 && (
        <Select
          label="Add field"
          inputSize="sm"
          fullWidth
          options={addable.map(field => ({
            value: field.key,
            label: field.key,
          }))}
          value=""
          onChange={key => {
            const field = addable.find(item => item.key === key)
            if (key && field)
              setDraft(next =>
                setIn(next, [...path, key], blankFor(field, fields[key]))
              )
          }}
        />
      )}
    </div>
  )
}

interface ItemCardProps {
  path: Path
  index: number
  total: number
  list: unknown[]
  expanded: boolean
  onToggle: () => void
  onMove: (to: number) => void
  onRemove: () => void
}

const ItemCard = ({
  path,
  index,
  total,
  list,
  expanded,
  onToggle,
  onMove,
  onRemove,
}: ItemCardProps) => {
  const { draft } = useEditor()
  const id = useId()
  const itemPath = [...path, index]
  const item = getIn(draft, itemPath)
  const title = itemTitle(item, index)
  const kind = kindOf(item)

  return (
    <li className="m-0! list-none rounded-md border border-ds-default bg-ds-elevation-surface">
      <div className="flex items-center gap-space-xs py-space-xs pr-space-xs pl-space-sm">
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={`${id}-body`}
          onClick={onToggle}
          className={cn(
            'flex min-w-0 flex-1 cursor-pointer items-center gap-space-sm rounded text-left text-label-md! text-ds-default',
            focusRingClass
          )}
        >
          <FiChevronRight
            aria-hidden
            className={cn(
              'size-4 shrink-0 text-ds-subtle transition-transform',
              expanded && 'rotate-90'
            )}
          />
          <span className="w-5 shrink-0 font-mono text-label-sm! text-ds-subtle">
            {index + 1}
          </span>
          <span className="truncate">{title}</span>
        </button>
        <Button
          type="button"
          size="xs"
          variant="ghost"
          icon={<FiArrowUp className="size-4" />}
          aria-label={`Move ${title} up`}
          disabled={index === 0}
          onClick={() => onMove(index - 1)}
        />
        <Button
          type="button"
          size="xs"
          variant="ghost"
          icon={<FiArrowDown className="size-4" />}
          aria-label={`Move ${title} down`}
          disabled={index === total - 1}
          onClick={() => onMove(index + 1)}
        />
        <Button
          type="button"
          size="xs"
          variant="ghost"
          icon={<FiTrash2 className="size-4" />}
          aria-label={`Remove ${title}`}
          onClick={onRemove}
        />
      </div>
      {expanded && (
        <div
          id={`${id}-body`}
          className="border-t border-ds-default p-space-sm"
        >
          {kind === 'object' ? (
            <ObjectFields path={itemPath} siblings={list} />
          ) : (
            <ValueControl
              id={`${id}-value`}
              path={itemPath}
              value={item}
              label={`Item ${index + 1}`}
            />
          )}
        </div>
      )}
    </li>
  )
}

export const ListEditor = ({ path }: { path: Path }) => {
  const { draft, fields, setDraft } = useEditor()
  const raw = getIn(draft, path)
  const list = Array.isArray(raw) ? raw : []
  const [expanded, setExpanded] = useState<Set<number>>(
    () => new Set(list.length ? [0] : [])
  )
  const toggle = (index: number) =>
    setExpanded(current => {
      const next = new Set(current)
      if (next.has(index)) next.delete(index)
      else next.add(index)
      return next
    })
  const canAdd = list.length > 0 || Boolean(fields.$template)
  const remap = (map: (index: number) => number | null) =>
    setExpanded(
      current =>
        new Set(
          [...current]
            .map(map)
            .filter((index): index is number => index !== null)
        )
    )
  const move = (from: number, to: number) => {
    if (to < 0 || to >= list.length) return
    setDraft(next => updateList(next, path, items => moveItem(items, from, to)))
    remap(index => (index === from ? to : index === to ? from : index))
  }
  const remove = (at: number) => {
    setDraft(next =>
      updateList(next, path, items => items.filter((_, i) => i !== at))
    )
    remap(index => (index === at ? null : index > at ? index - 1 : index))
  }

  return (
    <div className="flex flex-col gap-space-sm">
      <div className="flex items-center justify-between gap-space-sm">
        <span className="text-label-sm! text-ds-subtle">
          {list.length} {list.length === 1 ? 'item' : 'items'}
        </span>
        <Button
          type="button"
          size="sm"
          variant="outlinePrimary"
          icon={<FiPlus className="size-4" />}
          disabled={!canAdd}
          onClick={() => {
            setDraft(next =>
              updateList(next, path, items => [
                ...items,
                newItem(items, fields),
              ])
            )
            setExpanded(current => new Set(current).add(list.length))
          }}
        >
          Add item
        </Button>
      </div>
      {list.length === 0 && (
        <p className="m-0! text-label-sm! text-ds-subtle">
          {canAdd
            ? 'No items yet.'
            : 'No items to copy a shape from. Add a $template to the story fields config.'}
        </p>
      )}
      <ol className="m-0! flex flex-col gap-space-sm p-0!">
        {list.map((_, index) => (
          <ItemCard
            key={index}
            path={path}
            index={index}
            total={list.length}
            list={list}
            expanded={expanded.has(index)}
            onToggle={() => toggle(index)}
            onMove={to => move(index, to)}
            onRemove={() => remove(index)}
          />
        ))}
      </ol>
    </div>
  )
}
