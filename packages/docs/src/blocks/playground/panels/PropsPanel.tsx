import React from 'react'
import { FiRotateCcw } from 'react-icons/fi'
import { Button } from '@ui/components/button'
import { PropRow } from './PropRow'
import { resolveControl } from '@/utils/playground/playground'
import { sameValue } from '@/blocks/playground/_utils/sameValue'
import type {
  PlaygroundArgTypes,
  PlaygroundArgs,
  PlaygroundParameters,
} from '@/blocks/playground/types'

export interface PropsPanelProps {
  args: PlaygroundArgs
  initialArgs: PlaygroundArgs
  argTypes: PlaygroundArgTypes
  onChange: (updated: PlaygroundArgs) => void
  onReset: (names?: string[]) => void
  fields?: PlaygroundParameters['fields']
}

export const PropsPanel: React.FC<PropsPanelProps> = ({
  args,
  initialArgs,
  argTypes,
  onChange,
  onReset,
  fields,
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
        <span className="text-ds-label-sm! text-ds-subtle">
          {rows.length} props
        </span>
        <Button
          type="button"
          size="sm"
          variant="ghost"
          icon={<FiRotateCcw className="size-4" />}
          disabled={!changed}
          onClick={() => onReset()}
        >
          Reset all
        </Button>
      </div>

      <ul className="m-0! flex list-none! flex-col p-0!">
        {rows.map(({ name, argType, kind }) => (
          <PropRow
            key={name}
            name={name}
            argType={argType}
            kind={kind}
            value={args[name]}
            isChanged={!sameValue(args[name], initialArgs[name])}
            fields={fields?.[name]}
            args={fields?.[name] ? args : undefined}
            onChange={onChange}
            onReset={onReset}
          />
        ))}
      </ul>
    </div>
  )
}
