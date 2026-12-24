import type React from 'react'
import { cn } from '@ui/utils/tailwind'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Line, Panel, Stage } from '@/blocks/landing/previews/_parts/Stage'

export const CalendarPreview: React.FC = () => (
  <Stage>
    <Panel className="gap-1 p-space-sm">
      <Line width="40%" className="mb-1" />
      <span className="grid grid-cols-7 gap-1">
        {Array.from({ length: 21 }, (_, i) => (
          <span
            key={i}
            className={cn(
              'size-4 rounded-sm',
              i >= 9 && i <= 12
                ? 'mp-anim mp-fade bg-ds-primary-bold'
                : 'bg-ds-neutral-subtle'
            )}
            style={
              i >= 9 && i <= 12 ? revealDelay(200 + (i - 9) * 120) : undefined
            }
          />
        ))}
      </span>
    </Panel>
  </Stage>
)
