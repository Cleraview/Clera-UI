import type React from 'react'
import { cn } from '@ui/utils/tailwind'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Panel, Stage } from '@/blocks/landing/previews/_parts/Stage'
import { REACTIONS } from '@/blocks/landing/previews/components/chat/_parts'

export const ReactionPickerPreview: React.FC = () => (
  <Stage className="flex-col gap-1.5">
    <Panel className="mp-anim mp-rise flex-row gap-0.5 rounded-full p-1">
      {REACTIONS.map((emoji, index) => (
        <span
          key={emoji}
          className={cn(
            'flex size-7 items-center justify-center rounded-full text-base',
            index === 1 && 'mp-anim mp-press bg-ds-neutral-subtle'
          )}
          style={index === 1 ? revealDelay(500) : undefined}
        >
          {emoji}
        </span>
      ))}
    </Panel>
    <span className="h-6 w-40 rounded-2xl rounded-bl-sm bg-ds-neutral-subtle-pressed" />
  </Stage>
)
