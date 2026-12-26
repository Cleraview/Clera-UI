import type React from 'react'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Line, Panel, Stage } from '@/blocks/landing/previews/_parts/Stage'
import { Scrim } from '@/blocks/landing/previews/components/overlays/_parts'

export const DialogPreview: React.FC = () => (
  <Stage>
    <Scrim />
    <Panel
      className="mp-anim mp-rise relative w-48 gap-space-xs p-space-sm"
      style={revealDelay(200)}
    >
      <Line width="55%" className="bg-ds-neutral-bold" />
      <Line width="90%" />
      <Line width="70%" />
      <span className="mt-1 flex justify-end gap-1">
        <span className="h-4 w-10 rounded bg-ds-neutral" />
        <span className="h-4 w-10 rounded bg-ds-primary-bold" />
      </span>
    </Panel>
  </Stage>
)
