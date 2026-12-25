import type React from 'react'
import { FiFileText } from 'react-icons/fi'
import { cn } from '@ui/utils/tailwind'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Line, Stage } from '@/blocks/landing/previews/_parts/Stage'
import { TREE } from '@/blocks/landing/previews/components/navigation/_parts'

export const TreeNavPreview: React.FC = () => (
  <Stage className="justify-start pl-space-xl">
    <span className="flex w-40 flex-col gap-1">
      {TREE.map((row, index) => (
        <span
          key={index}
          className={cn(
            'mp-anim mp-rise relative flex h-5 items-center gap-1 rounded px-1',
            row.depth && 'ml-3 border-l border-ds-default pl-2',
            row.active && 'bg-ds-selected'
          )}
          style={revealDelay(index * 120)}
        >
          {!row.depth && <FiFileText className="size-3 text-ds-subtle" />}
          <Line
            width={row.width}
            className={row.active ? 'bg-ds-primary-bold' : undefined}
          />
        </span>
      ))}
    </span>
  </Stage>
)
