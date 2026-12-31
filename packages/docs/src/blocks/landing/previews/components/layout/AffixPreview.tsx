import type React from 'react'
import { Stage } from '@/blocks/landing/previews/_parts/Stage'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { cn } from '@ui/utils/tailwind'

const LINES = ['w-3/4', 'w-full', 'w-5/6', 'w-2/3']

export const AffixPreview: React.FC = () => (
  <Stage>
    <span className="flex h-28 w-44 flex-col overflow-hidden rounded-md border border-ds-default bg-ds-elevation-surface">
      <span
        className="mp-anim mp-rise z-10 flex items-center justify-between bg-ds-elevation-surface px-3 py-2 shadow-ds-elevation-overlay"
        style={revealDelay(0)}
      >
        <span className="h-1.5 w-12 rounded-full bg-ds-neutral-bold opacity-60" />
        <span className="h-3.5 w-8 rounded-sm bg-ds-primary-bold" />
      </span>
      <span className="flex flex-col gap-2.5 px-3 pt-3">
        {LINES.map((width, index) => (
          <span
            key={width}
            className={cn(
              'mp-anim mp-rise h-1.5 rounded-full bg-ds-neutral',
              width
            )}
            style={revealDelay(150 + index * 80)}
          />
        ))}
      </span>
    </span>
  </Stage>
)
