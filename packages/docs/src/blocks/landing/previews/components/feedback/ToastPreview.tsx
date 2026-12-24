import type React from 'react'
import { FiCheckCircle } from 'react-icons/fi'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Line, Panel, Stage } from '@/blocks/landing/previews/_parts/Stage'

export const ToastPreview: React.FC = () => (
  <Stage className="items-end justify-end">
    <Panel
      className="mp-anim mp-rise w-48 flex-row items-center gap-space-xs p-space-sm"
      style={revealDelay(250)}
    >
      <FiCheckCircle className="size-4 shrink-0 text-ds-success" />
      <span className="flex flex-1 flex-col gap-1.5">
        <Line width="60%" className="bg-ds-neutral-bold" />
        <Line width="85%" />
      </span>
    </Panel>
  </Stage>
)
