import type React from 'react'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Line, Stage } from '@/blocks/landing/previews/_parts/Stage'

export const ProgressBarPreview: React.FC = () => (
  <Stage className="flex-col gap-space-xs">
    <span className="flex w-48 justify-between">
      <Line width="35%" />
      <span className="text-ds-label-xs text-ds-subtle">64%</span>
    </span>
    <span className="h-2 w-48 overflow-hidden rounded-full bg-ds-neutral">
      <span
        className="mp-anim mp-stream block h-full w-[64%] origin-left rounded-full bg-ds-primary-bold"
        style={revealDelay(200)}
      />
    </span>
  </Stage>
)
