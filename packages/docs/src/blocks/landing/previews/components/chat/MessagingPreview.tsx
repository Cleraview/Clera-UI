import type React from 'react'
import { FiSend } from 'react-icons/fi'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Panel, Stage } from '@/blocks/landing/previews/_parts/Stage'
import { Message } from '@/blocks/landing/previews/components/chat/_parts'

export const MessagingPreview: React.FC = () => (
  <Stage>
    <Panel className="w-52 gap-1.5 p-space-xs">
      <span className="flex flex-col gap-1 px-1 pt-1">
        <Message width="65%" at={0} />
        <Message width="50%" mine at={300} />
        <span className="flex gap-0.5 self-start rounded-2xl rounded-bl-sm bg-ds-neutral-subtle-pressed px-2 py-1.5">
          {[0, 1, 2].map(index => (
            <span
              key={index}
              className="mp-anim mp-dot size-1 rounded-full bg-ds-neutral-bold"
              style={revealDelay(600 + index * 150)}
            />
          ))}
        </span>
      </span>
      <span className="flex h-7 items-center justify-between rounded-md border border-ds-input bg-ds-input px-2">
        <span className="h-1.5 w-20 rounded-full bg-ds-neutral" />
        <FiSend className="size-3 text-ds-primary" />
      </span>
    </Panel>
  </Stage>
)
