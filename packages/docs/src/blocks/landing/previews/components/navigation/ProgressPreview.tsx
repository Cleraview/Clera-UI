import type React from 'react'
import { Line, Stage } from '@/blocks/landing/previews/_parts/Stage'

export const ProgressPreview: React.FC = () => (
  <Stage className="items-start p-0">
    <span className="absolute inset-x-0 top-0 h-1 bg-ds-neutral-subtle">
      <span className="mp-anim mp-stream block h-full w-3/4 origin-left bg-ds-primary-bold" />
    </span>
    <span className="mt-space-lg flex w-48 flex-col gap-space-xs">
      <Line width="45%" className="bg-ds-neutral-bold" />
      <Line width="90%" />
      <Line width="75%" />
    </span>
  </Stage>
)
