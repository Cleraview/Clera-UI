import type React from 'react'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Line, Panel, Stage } from '@/blocks/landing/previews/_parts/Stage'

export const SpotlightPreview: React.FC = () => (
  <Stage className="justify-start gap-space-md pl-space-xl">
    <span className="relative flex flex-col gap-1.5">
      <span className="h-6 w-20 rounded-md bg-ds-neutral" />
      <span className="relative z-10 h-6 w-20 rounded-md bg-ds-primary-bold" />
      <span className="h-6 w-20 rounded-md bg-ds-neutral" />
      <span
        className="mp-anim mp-ring absolute top-[30px] -left-1 h-8 w-22 rounded-lg border-2 border-(--background-color-ds-primary-bold)"
        style={revealDelay(300)}
      />
    </span>
    <Panel
      className="mp-anim mp-rise w-28 gap-1.5 p-space-xs"
      style={revealDelay(450)}
    >
      <Line width="70%" className="bg-ds-neutral-bold" />
      <Line width="90%" />
      <span className="mt-0.5 flex justify-between">
        <span className="text-label-xs text-ds-subtle">1 of 3</span>
        <span className="h-3 w-8 rounded bg-ds-primary-bold" />
      </span>
    </Panel>
  </Stage>
)
