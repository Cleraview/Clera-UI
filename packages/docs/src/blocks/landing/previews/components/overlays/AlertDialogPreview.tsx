import type React from 'react'
import { FiAlertTriangle } from 'react-icons/fi'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Line, Panel, Stage } from '@/blocks/landing/previews/_parts/Stage'
import { Scrim } from '@/blocks/landing/previews/components/overlays/_parts'

export const AlertDialogPreview: React.FC = () => (
  <Stage>
    <Scrim />
    <Panel
      className="mp-anim mp-rise relative w-48 gap-space-xs p-space-sm"
      style={revealDelay(200)}
    >
      <span className="flex items-center gap-space-xs">
        <FiAlertTriangle className="size-4 text-ds-destructive" />
        <Line width="50%" className="bg-ds-neutral-bold" />
      </span>
      <Line width="85%" />
      <span className="mt-1 flex justify-end gap-1">
        <span className="h-4 w-10 rounded bg-ds-neutral" />
        <span
          className="mp-anim mp-press h-4 w-12 rounded bg-ds-destructive-bold"
          style={revealDelay(800)}
        />
      </span>
    </Panel>
  </Stage>
)
