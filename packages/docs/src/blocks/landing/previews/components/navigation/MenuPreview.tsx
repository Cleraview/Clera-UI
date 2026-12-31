import type React from 'react'
import { FiChevronDown } from 'react-icons/fi'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Line, Panel, Stage } from '@/blocks/landing/previews/_parts/Stage'

export const MenuPreview: React.FC = () => (
  <Stage className="flex-col items-stretch justify-start gap-1 px-space-lg pt-space-md">
    <span className="flex items-center gap-space-sm rounded-md border border-ds-default bg-ds-elevation-surface px-space-sm py-1.5">
      <span className="size-3 rounded-sm bg-ds-primary-bold" />
      <span className="flex items-center gap-0.5 text-ds-label-xs font-semibold text-ds-default">
        Product
        <FiChevronDown className="size-3" />
      </span>
      <Line width="28px" />
      <Line width="34px" />
    </span>
    <Panel
      className="mp-anim mp-rise grid grid-cols-2 gap-space-xs p-space-sm"
      style={revealDelay(300)}
    >
      {[0, 1, 2, 3].map(index => (
        <span key={index} className="flex items-center gap-1">
          <span className="size-3 rounded-sm bg-ds-neutral" />
          <Line width={`${50 + index * 10}%`} />
        </span>
      ))}
    </Panel>
  </Stage>
)
