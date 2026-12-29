import { memo, useCallback } from 'react'
import { FiInfo, FiRotateCcw } from 'react-icons/fi'
import { Tooltip } from '@ui/components/tooltip'
import { focusRingClass } from '@/blocks/layout'
import { DefaultValue } from './DefaultValue'
import { PropControl } from './PropControl'
import { cn } from '@ui/utils/tailwind'
import { splitDescription } from '@/utils/playground/playground'
import { controlId } from '@/blocks/playground/_utils/controlId'
import { sameValue } from '@/blocks/playground/_utils/sameValue'
import type {
  PlaygroundArgType,
  PlaygroundControlKind,
} from '@/utils/playground/playground'
import type { PlaygroundFieldsConfig } from '@/utils/playground/playgroundFields'
import type { PlaygroundArgs } from '@/blocks/playground/types'

export interface PropRowProps {
  name: string
  argType: PlaygroundArgType
  kind: PlaygroundControlKind | null
  value: unknown
  isChanged: boolean
  fields?: PlaygroundFieldsConfig
  args?: PlaygroundArgs
  onChange: (updated: PlaygroundArgs) => void
  onReset: (names?: string[]) => void
}

const isSameRow = (previous: PropRowProps, next: PropRowProps) =>
  previous.name === next.name &&
  previous.argType === next.argType &&
  previous.kind === next.kind &&
  previous.isChanged === next.isChanged &&
  previous.fields === next.fields &&
  previous.onChange === next.onChange &&
  previous.onReset === next.onReset &&
  sameValue(previous.value, next.value) &&
  sameValue(previous.args, next.args)

const PropRowView = ({
  name,
  argType,
  kind,
  value,
  isChanged,
  fields,
  args,
  onChange,
  onReset,
}: PropRowProps) => {
  const { short, full, truncated } = splitDescription(argType.description)
  const fallback = argType.table?.defaultValue?.summary
  const changeValue = useCallback(
    (updated: unknown) => onChange({ [name]: updated }),
    [onChange, name]
  )
  const resetValue = useCallback(() => onReset([name]), [onReset, name])

  return (
    <li
      key={name}
      data-prop={name}
      className="m-0! flex flex-col gap-space-xs border-t border-ds-default py-space-sm"
    >
      <div className="flex items-center justify-between gap-space-sm">
        <div className="flex min-w-0 items-center gap-space-xs">
          <label
            htmlFor={kind === 'radio' ? undefined : controlId(name)}
            className="truncate font-mono text-label-sm! font-semibold text-ds-default"
          >
            {name}
          </label>
          {isChanged && (
            <Tooltip content="Reset" side="top">
              <button
                type="button"
                aria-label={`Reset ${name}`}
                onClick={resetValue}
                className={cn(
                  'flex size-6 cursor-pointer items-center justify-center rounded text-ds-subtle hover:bg-ds-neutral-hovered hover:text-ds-default',
                  focusRingClass
                )}
              >
                <FiRotateCcw className="size-4" />
              </button>
            </Tooltip>
          )}
        </div>
        <DefaultValue name={name} value={fallback} />
      </div>

      {short && (
        <p className="m-0! flex items-start gap-space-xs text-label-sm! text-ds-subtle">
          <span className="line-clamp-2 min-w-0 break-words">{short}</span>
          {truncated && (
            <Tooltip
              content={<span className="block max-w-72">{full}</span>}
              side="left"
            >
              <button
                type="button"
                aria-label={`More about ${name}`}
                className={cn(
                  '-my-1 flex size-6 shrink-0 cursor-help items-center justify-center rounded text-ds-subtle hover:text-ds-default',
                  focusRingClass
                )}
              >
                <FiInfo className="size-4" />
              </button>
            </Tooltip>
          )}
        </p>
      )}

      {kind && (
        <PropControl
          name={name}
          kind={kind}
          argType={argType}
          value={value}
          fields={fields}
          args={args}
          onChange={changeValue}
        />
      )}
    </li>
  )
}

export const PropRow = memo(PropRowView, isSameRow)
