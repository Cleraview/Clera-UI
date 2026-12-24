import type React from 'react'
import { FiSend } from 'react-icons/fi'
import { cn } from '@ui/utils/tailwind'
import { revealDelay } from '../_utils/revealDelay'
import { Panel, Stage } from './Stage'

const Message: React.FC<{ mine?: boolean; width: string; at: number }> = ({
  mine,
  width,
  at,
}) => (
  <span
    className={cn(
      'mp-anim mp-rise block h-6 rounded-2xl',
      mine
        ? 'self-end rounded-br-sm bg-ds-primary-bold'
        : 'self-start rounded-bl-sm bg-ds-neutral-subtle-pressed'
    )}
    style={{ width, ...revealDelay(at) }}
  />
)

export const BubblePreview: React.FC = () => (
  <Stage>
    <span className="flex w-52 flex-col gap-1.5">
      <Message width="70%" at={0} />
      <Message width="55%" mine at={350} />
      <Message width="45%" at={700} />
    </span>
  </Stage>
)

const REACTIONS = ['👍', '❤️', '😂', '🎉', '👀']

export const ReactionPickerPreview: React.FC = () => (
  <Stage className="flex-col gap-1.5">
    <Panel className="mp-anim mp-rise flex-row gap-0.5 rounded-full p-1">
      {REACTIONS.map((emoji, i) => (
        <span
          key={emoji}
          className={cn(
            'flex size-7 items-center justify-center rounded-full text-base',
            i === 1 && 'mp-anim mp-press bg-ds-neutral-subtle'
          )}
          style={i === 1 ? revealDelay(500) : undefined}
        >
          {emoji}
        </span>
      ))}
    </Panel>
    <span className="h-6 w-40 rounded-2xl rounded-bl-sm bg-ds-neutral-subtle-pressed" />
  </Stage>
)

export const AttachmentPreview: React.FC = () => (
  <Stage>
    <Panel className="w-52 flex-row items-center gap-space-xs p-space-sm">
      <span className="relative block h-6 w-5 shrink-0 rounded-[3px] border border-ds-bold bg-ds-elevation-surface">
        <span className="absolute top-0 right-0 size-1.5 rounded-bl-[2px] border-b border-l border-ds-bold bg-ds-neutral" />
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="flex items-center justify-between gap-space-xs text-label-xs">
          <span className="truncate font-semibold text-ds-default">
            report.pdf
          </span>
          <span className="shrink-0 text-ds-subtle">2.4 MB</span>
        </span>
        <span className="h-1 overflow-hidden rounded-full bg-ds-neutral">
          <span
            className="mp-anim mp-stream block h-full origin-left rounded-full bg-ds-primary-bold"
            style={revealDelay(200)}
          />
        </span>
      </span>
    </Panel>
  </Stage>
)

export const MessagingPreview: React.FC = () => (
  <Stage>
    <Panel className="w-52 gap-1.5 p-space-xs">
      <span className="flex flex-col gap-1 px-1 pt-1">
        <Message width="65%" at={0} />
        <Message width="50%" mine at={300} />
        <span className="flex gap-0.5 self-start rounded-2xl rounded-bl-sm bg-ds-neutral-subtle-pressed px-2 py-1.5">
          {[0, 1, 2].map(i => (
            <span
              key={i}
              className="mp-anim mp-dot size-1 rounded-full bg-ds-neutral-bold"
              style={revealDelay(600 + i * 150)}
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
