import type React from 'react'
import { FiInfo } from 'react-icons/fi'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Line, Stage } from '@/blocks/landing/previews/_parts/Stage'

export const CalloutPreview: React.FC = () => (
  <Stage>
    <span
      className="mp-anim mp-rise flex w-52 items-start gap-space-xs rounded-lg bg-ds-info p-space-sm"
      style={revealDelay(200)}
    >
      <FiInfo className="mt-px size-4 shrink-0 text-ds-info" />
      <span className="flex flex-1 flex-col gap-1.5">
        <Line width="55%" className="bg-ds-neutral-bold" />
        <Line width="90%" />
      </span>
    </span>
  </Stage>
)
