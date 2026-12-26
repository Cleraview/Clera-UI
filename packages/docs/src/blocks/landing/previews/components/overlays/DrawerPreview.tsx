import type React from 'react'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Line, Stage } from '@/blocks/landing/previews/_parts/Stage'
import { Scrim } from '@/blocks/landing/previews/components/overlays/_parts'

export const DrawerPreview: React.FC = () => (
  <Stage className="justify-end p-0">
    <Scrim />
    <span
      className="mp-anim mp-knob-lg relative flex h-full w-28 flex-col gap-space-xs border-l border-ds-default bg-ds-elevation-surface-overlay p-space-sm"
      style={revealDelay(150)}
    >
      <Line width="60%" className="bg-ds-neutral-bold" />
      <Line width="90%" />
      <Line width="75%" />
      <Line width="85%" />
    </span>
  </Stage>
)
