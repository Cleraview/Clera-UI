import type React from 'react'
import { FiCopy } from 'react-icons/fi'
import { cn } from '@ui/utils/tailwind'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Panel, Stage } from '@/blocks/landing/previews/_parts/Stage'
import { CODE } from '@/blocks/landing/previews/components/content/_parts'

export const CodeBlockPreview: React.FC = () => (
  <Stage>
    <Panel className="w-52 gap-1.5 p-space-sm">
      <span className="mb-0.5 flex items-center justify-between">
        <span className="flex gap-1">
          <span className="h-3 w-8 rounded-sm bg-ds-selected" />
          <span className="h-3 w-8 rounded-sm bg-ds-neutral" />
        </span>
        <FiCopy className="size-3 text-ds-subtle" />
      </span>
      {CODE.map((row, index) => (
        <span
          key={index}
          className="mp-anim mp-rise flex gap-1"
          style={revealDelay(index * 150)}
        >
          {row.map(token => (
            <span key={token} className={cn('h-2 rounded-full', token)} />
          ))}
        </span>
      ))}
    </Panel>
  </Stage>
)
