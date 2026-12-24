import type React from 'react'
import { FiImage } from 'react-icons/fi'
import { Line, Panel, Stage } from '@/blocks/landing/previews/_parts/Stage'

export const CardPreview: React.FC = () => (
  <Stage>
    <Panel className="mp-anim mp-rise w-44 overflow-hidden">
      <span className="flex h-14 items-center justify-center bg-ds-neutral">
        <FiImage className="size-5 text-ds-subtle" />
      </span>
      <span className="flex flex-col gap-1.5 p-space-sm">
        <Line width="60%" className="bg-ds-neutral-bold" />
        <Line width="90%" />
      </span>
    </Panel>
  </Stage>
)
