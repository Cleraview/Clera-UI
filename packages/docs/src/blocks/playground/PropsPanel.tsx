import React from 'react'
import { FiInfo, FiRotateCcw } from 'react-icons/fi'
import { Button } from '@ui/components/button'
import { Tooltip } from '@ui/components/tooltip'
import { cn } from '@ui/utils/tailwind'
import { focusRingClass } from '../layout'
import { resolveControl, splitDescription } from '../../utils/playground'
import { PropControl, controlId } from './PropControl'
import type { PlaygroundArgTypes, PlaygroundArgs } from './types'

export interface PropsPanelProps {
  args: PlaygroundArgs
  initialArgs: PlaygroundArgs
  argTypes: PlaygroundArgTypes
  onChange: (updated: PlaygroundArgs) => void
  onReset: (names?: string[]) => void
}

const sameValue = (a: unknown, b: unknown) =>
  JSON.stringify(a) === JSON.stringify(b)

export const PropsPanel: React.FC<PropsPanelProps> = ({
  args,
  initialArgs,
  argTypes,
  onChange,
  onReset,
}) => {
  const rows = Object.entries(argTypes)
    .map(([name, argType]) => ({
      name,
      argType,
      kind: resolveControl(argType),
    }))
    .filter(row => row.kind !== null)

  const changed = rows.some(
    row => !sameValue(args[row.name], initialArgs[row.name])
  )

  return (
    <div data-testid="playground-props" className="flex flex-col">
      <div className="flex items-center justify-between pb-space-sm">
        <span className="text-label-sm! text-ds-subtle">
          {rows.length} props
        </span>
        <Button
          type="button"
          size="sm"
          variant="ghost"
          icon={<FiRotateCcw />}
          disabled={!changed}
          onClick={() => onReset()}
        >
          Reset all
        </Button>
      </div>

      <ul className="m-0! flex list-none! flex-col p-0!">
        {rows.map(({ name, argType, kind }) => {
          const { short, full, truncated } = splitDescription(
            argType.description
          )
          const fallback = argType.table?.defaultValue?.summary
          const isChanged = !sameValue(args[name], initialArgs[name])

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
                        onClick={() => onReset([name])}
                        className={cn(
                          'flex size-6 cursor-pointer items-center justify-center rounded text-ds-subtle hover:bg-ds-neutral-hovered hover:text-ds-default',
                          focusRingClass
                        )}
                      >
                        <FiRotateCcw className="size-3" />
                      </button>
                    </Tooltip>
                  )}
                </div>
                <span className="shrink-0 text-label-xs! text-ds-subtle">
                  Default{' '}
                  <code className="rounded bg-ds-neutral px-1 font-mono text-ds-default">
                    {fallback === undefined || fallback === ''
                      ? '""'
                      : fallback}
                  </code>
                </span>
              </div>

              {short && (
                <p className="m-0! flex items-start gap-space-xs text-label-sm! text-ds-subtle">
                  <span className="line-clamp-2">{short}</span>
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
                        <FiInfo className="size-3.5" />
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
                  value={args[name]}
                  onChange={value => onChange({ [name]: value })}
                />
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
