import type React from 'react'
import { cn } from '@ui/utils/tailwind'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Stage } from '@/blocks/landing/previews/_parts/Stage'

export const PaginationPreview: React.FC = () => (
  <Stage className="gap-1">
    {['1', '2', '3', '…', '9'].map((page, index) => (
      <span
        key={page}
        className={cn(
          'flex size-7 items-center justify-center rounded-md text-ds-label-sm',
          index === 1
            ? 'mp-anim mp-press bg-ds-primary-bold text-ds-inverse'
            : 'text-ds-default'
        )}
        style={index === 1 ? revealDelay(400) : undefined}
      >
        {page}
      </span>
    ))}
  </Stage>
)
