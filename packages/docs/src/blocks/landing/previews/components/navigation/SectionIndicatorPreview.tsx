import type React from 'react'
import { cn } from '@ui/utils/tailwind'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Line, Stage } from '@/blocks/landing/previews/_parts/Stage'

export const SectionIndicatorPreview: React.FC = () => (
  <Stage className="justify-between px-space-xl">
    <span className="flex w-40 flex-col gap-space-xs">
      <Line width="50%" className="bg-ds-neutral-bold" />
      <Line width="90%" />
      <Line width="80%" />
      <Line width="65%" />
    </span>
    <span className="flex flex-col gap-1.5">
      {[0, 1, 2, 3, 4].map(i => (
        <span
          key={i}
          className={cn(
            'size-1.5 rounded-full',
            i === 2
              ? 'mp-anim mp-press bg-ds-primary-bold'
              : 'bg-ds-neutral-bold opacity-40'
          )}
          style={i === 2 ? revealDelay(400) : undefined}
        />
      ))}
    </span>
  </Stage>
)
