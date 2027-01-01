import type React from 'react'
import { cn } from '@ui/utils/tailwind'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Stage } from '@/blocks/landing/previews/_parts/Stage'

const ROWS = [
  { width: 'w-16', isSelected: true },
  { width: 'w-20', isSelected: false },
  { width: 'w-14', isSelected: true },
]

export const ActionBarPreview: React.FC = () => (
  <Stage>
    <span className="relative flex h-28 w-48 flex-col overflow-hidden rounded-md border border-ds-default bg-ds-elevation-surface">
      {ROWS.map(({ width, isSelected }) => (
        <span
          key={width}
          className={cn(
            'flex h-6 items-center gap-2 border-b border-ds-default px-2.5',
            isSelected && 'bg-ds-selected'
          )}
        >
          <span
            className={cn(
              'size-2.5 rounded-[3px] border border-ds-default',
              isSelected && 'border-transparent bg-ds-primary-bold'
            )}
          />
          <span
            className={cn('h-1.5 rounded-full bg-ds-neutral-bold/40', width)}
          />
        </span>
      ))}
      <span
        className="mp-anim mp-rise absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-md border border-ds-default bg-ds-elevation-surface-raised px-2 py-1.5 shadow-ds-elevation-overlay"
        style={revealDelay(150)}
      >
        <span className="text-ds-label-xs font-semibold text-ds-default">
          2
        </span>
        <span className="h-3 w-px bg-(--border-color-ds-default)" />
        <span className="h-1.5 w-8 rounded-full bg-ds-neutral-bold/60" />
        <span className="h-1.5 w-6 rounded-full bg-ds-neutral-bold/60" />
        <span className="h-1.5 w-6 rounded-full bg-ds-destructive-bold" />
      </span>
    </span>
  </Stage>
)
