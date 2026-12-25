import type React from 'react'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Line, Panel, Stage } from '@/blocks/landing/previews/_parts/Stage'

export const SkeletonPreview: React.FC = () => (
  <Stage>
    <Panel className="w-48 gap-space-xs p-space-sm">
      <span className="flex items-center gap-space-xs">
        <span className="size-6 shrink-0 rounded-full bg-ds-skeleton" />
        <Line width="50%" className="bg-ds-skeleton" />
      </span>
      {['90%', '75%', '60%'].map((width, index) => (
        <Line
          key={width}
          width={width}
          className="mp-anim mp-fade bg-ds-skeleton"
          style={revealDelay(150 * index)}
        />
      ))}
    </Panel>
  </Stage>
)
