import React from 'react'
import { FiTrash2, FiZap } from 'react-icons/fi'
import { Button } from '@ui/components/button'
import type { PlaygroundActionEntry } from './types'

export interface ActionsPanelProps {
  entries: PlaygroundActionEntry[]
  available: string[]
  onClear: () => void
}

const formatTime = (time: Date) =>
  time.toLocaleTimeString(undefined, {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })

export const ActionsPanel: React.FC<ActionsPanelProps> = ({
  entries,
  available,
  onClear,
}) => (
  <div data-testid="playground-actions" className="flex flex-col">
    <div className="flex items-center justify-between pb-space-sm">
      <span
        role="status"
        aria-live="polite"
        className="text-label-sm! text-ds-subtle"
      >
        {entries.length} {entries.length === 1 ? 'event' : 'events'}
        {entries[0] ? `, last ${entries[0].name}` : ''}
      </span>
      <Button
        type="button"
        size="sm"
        variant="ghost"
        icon={<FiTrash2 className="size-4" />}
        disabled={entries.length === 0}
        onClick={onClear}
      >
        Clear
      </Button>
    </div>

    {entries.length === 0 ? (
      <div className="flex flex-col items-center gap-space-xs rounded-md border border-dashed border-ds-default px-space-md py-space-lg text-center">
        <FiZap className="size-5 text-ds-subtle" aria-hidden />
        <p className="m-0! text-label-sm! text-ds-subtle">
          Interact with the preview to see events here.
        </p>
        {available.length > 0 && (
          <p className="m-0! text-label-xs! text-ds-subtle">
            Listening to{' '}
            {available.map((name, index) => (
              <React.Fragment key={name}>
                {index > 0 && ', '}
                <code className="font-mono text-ds-default">{name}</code>
              </React.Fragment>
            ))}
          </p>
        )}
      </div>
    ) : (
      <ol
        aria-label="Action log"
        className="m-0! flex list-none! flex-col p-0!"
      >
        {entries.map(entry => (
          <li
            key={entry.id}
            className="m-0! flex flex-col gap-0.5 border-t border-ds-default py-space-xs"
          >
            <div className="flex items-center justify-between gap-space-sm">
              <code className="font-mono text-label-sm! font-semibold text-ds-default">
                {entry.name}
              </code>
              <time className="text-label-xs! text-ds-subtle tabular-nums">
                {formatTime(entry.time)}
              </time>
            </div>
            <code className="truncate font-mono text-label-xs! text-ds-subtle">
              {entry.summary}
            </code>
          </li>
        ))}
      </ol>
    )}
  </div>
)
