import type React from 'react'
import { cn } from '@ui/utils/tailwind'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Stage } from '@/blocks/landing/previews/_parts/Stage'

const TOOLS = ['minus', 'zoom', 'plus', 'separator', 'grid', 'expand']

const ToolGlyph = ({ tool }: { tool: string }) => {
  if (tool === 'zoom') {
    return <span className="text-ds-label-xs text-ds-default">100%</span>
  }
  if (tool === 'grid') {
    return (
      <span className="grid size-3 grid-cols-2 gap-px">
        {[0, 1, 2, 3].map(cell => (
          <span key={cell} className="rounded-[1px] bg-current" />
        ))}
      </span>
    )
  }
  if (tool === 'expand') {
    return (
      <span className="size-3 rounded-[2px] border-[1.5px] border-current" />
    )
  }
  return (
    <span className="relative size-3">
      <span className="absolute top-1/2 left-0 h-[1.5px] w-3 -translate-y-1/2 bg-current" />
      {tool === 'plus' && (
        <span className="absolute top-0 left-1/2 h-3 w-[1.5px] -translate-x-1/2 bg-current" />
      )}
    </span>
  )
}

export const ToolbarPreview: React.FC = () => (
  <Stage>
    <span className="flex items-center gap-0.5 rounded-full border border-ds-default bg-ds-elevation-surface-raised p-1 shadow-ds-elevation-overlay">
      {TOOLS.map(tool =>
        tool === 'separator' ? (
          <span
            key={tool}
            className="mx-0.5 h-4 w-px bg-(--border-color-ds-default)"
          />
        ) : (
          <span
            key={tool}
            className={cn(
              'flex h-6 min-w-6 items-center justify-center rounded-full px-1 text-ds-subtle',
              tool === 'grid' &&
                'mp-anim mp-press bg-ds-selected text-ds-selected'
            )}
            style={tool === 'grid' ? revealDelay(400) : undefined}
          >
            <ToolGlyph tool={tool} />
          </span>
        )
      )}
    </span>
  </Stage>
)
