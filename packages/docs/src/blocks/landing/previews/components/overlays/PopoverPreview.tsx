import type React from 'react'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Line, Panel, Stage } from '@/blocks/landing/previews/_parts/Stage'
import { Trigger } from '@/blocks/landing/previews/components/overlays/_parts'

export const PopoverPreview: React.FC = () => (
  <Stage className="flex-col gap-1.5">
    <Panel
      className="mp-anim mp-rise w-40 gap-space-xs p-space-sm"
      style={revealDelay(300)}
    >
      <Line width="50%" className="bg-ds-neutral-bold" />
      <Line width="90%" />
      <Line width="70%" />
    </Panel>
    <Trigger label="Details" />
  </Stage>
)
