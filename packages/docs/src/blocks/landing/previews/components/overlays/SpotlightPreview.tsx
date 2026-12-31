import type React from 'react'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Line, Panel, Stage } from '@/blocks/landing/previews/_parts/Stage'

export const SpotlightPreview: React.FC = () => (
  <Stage className="justify-start gap-space-md pl-space-xl">
    <span className="flex flex-col gap-1.5">
      <span className="h-6 w-20 rounded-md border border-ds-default bg-ds-elevation-surface" />
      <span className="relative h-6 w-20">
        <span className="absolute inset-0 z-10 rounded-md bg-ds-primary-bold" />
        <span
          className="mp-anim mp-ring absolute -inset-1 rounded-lg border-2 border-(--background-color-ds-primary-bold)"
          style={revealDelay(300)}
        />
      </span>
      <span className="h-6 w-20 rounded-md border border-ds-default bg-ds-elevation-surface" />
    </span>
    <Panel
      className="mp-anim mp-rise w-28 gap-1.5 p-space-xs"
      style={revealDelay(450)}
    >
      <Line width="70%" className="bg-ds-neutral-bold" />
      <Line width="90%" />
      <span className="mt-0.5 flex justify-between">
        <span className="text-ds-label-xs text-ds-subtle">1 of 3</span>
        <span className="h-3 w-8 rounded bg-ds-primary-bold" />
      </span>
    </Panel>
  </Stage>
)
