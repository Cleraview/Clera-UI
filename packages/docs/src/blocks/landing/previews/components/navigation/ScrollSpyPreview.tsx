import type React from 'react'
import { cn } from '@ui/utils/tailwind'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Line, Stage } from '@/blocks/landing/previews/_parts/Stage'

const ROWS = [
  { width: '56px' },
  { width: '72px', isActive: true },
  { width: '48px', isNested: true },
  { width: '64px' },
  { width: '40px' },
]

export const ScrollSpyPreview: React.FC = () => (
  <Stage>
    <span className="flex w-36 flex-col border-l border-ds-default">
      {ROWS.map(({ width, isActive, isNested }, index) => (
        <span
          key={width}
          className={cn(
            'mp-anim mp-rise relative flex h-6 items-center pl-4',
            isNested && 'pl-7'
          )}
          style={revealDelay(index * 100)}
        >
          {isActive && (
            <span className="absolute top-0.5 bottom-0.5 -left-0.5 w-[3px] rounded-full bg-ds-primary-bold" />
          )}
          <Line
            width={width}
            className={isActive ? 'bg-ds-primary-bold' : undefined}
          />
        </span>
      ))}
    </span>
  </Stage>
)
