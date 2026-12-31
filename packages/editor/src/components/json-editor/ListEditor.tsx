import { useId, useState } from 'react'
import {
  FiArrowDown,
  FiArrowUp,
  FiChevronRight,
  FiPlus,
  FiTrash2,
} from 'react-icons/fi'
import { Button } from '@ui/components/button'
import { focusRing } from '@ui/components/_core/focus'
import { ObjectFields } from './ObjectFields'
import { ValueControl } from './ValueControl'
import { cn } from '@ui/utils/tailwind'
import { useEditor } from '@editor/contexts/playground-editor/EditorContext'
import {
  getIn,
  itemTitle,
  kindOf,
  moveItem,
  newItem,
  updateList,
  type Path,
} from '@editor/utils/playground/playgroundFields'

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
            'flex min-w-0 flex-1 cursor-pointer items-center gap-space-sm rounded text-left text-ds-label-md! text-ds-default',
            focusRing
          )}
        >
          <FiChevronRight
            aria-hidden
            className={cn(
              'size-4 shrink-0 text-ds-subtle transition-transform',
              expanded && 'rotate-90'
            )}
          />
          <span className="w-5 shrink-0 font-mono text-ds-label-sm! text-ds-subtle">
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
      updateList(next, path, items => items.filter((_, index) => index !== at))
    )
    remap(index => (index === at ? null : index > at ? index - 1 : index))
  }

  return (
    <div className="flex flex-col gap-space-sm">
      <div className="flex items-center justify-between gap-space-sm">
        <span className="text-ds-label-sm! text-ds-subtle">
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
        <p className="m-0! text-ds-label-sm! text-ds-subtle">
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
