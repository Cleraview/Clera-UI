import type React from 'react'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Panel, Stage } from '@/blocks/landing/previews/_parts/Stage'

export const AttachmentPreview: React.FC = () => (
  <Stage>
    <Panel className="w-52 flex-row items-center gap-space-xs p-space-sm">
      <span className="relative block h-6 w-5 shrink-0 rounded-[3px] border border-ds-bold bg-ds-elevation-surface">
        <span className="absolute top-0 right-0 size-1.5 rounded-bl-[2px] border-b border-l border-ds-bold bg-ds-neutral" />
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="flex items-center justify-between gap-space-xs text-ds-label-xs">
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
