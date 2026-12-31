import type React from 'react'
import { FiInfo } from 'react-icons/fi'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Line, Stage } from '@/blocks/landing/previews/_parts/Stage'

export const BannerPreview: React.FC = () => (
  <Stage>
    <span className="flex w-52 flex-col overflow-hidden rounded-lg border border-ds-default bg-ds-elevation-surface">
      <span
        className="mp-anim mp-rise flex items-center justify-center gap-1.5 bg-ds-info-bold px-space-sm py-1.5 text-ds-inverse"
        style={revealDelay(200)}
      >
        <FiInfo className="size-3.5 shrink-0" />
        <Line width="55%" className="bg-current/70" />
      </span>
      <span className="flex flex-col gap-1.5 p-space-sm">
        <Line width="40%" className="bg-ds-neutral-bold" />
        <Line width="90%" />
        <Line width="70%" />
      </span>
    </span>
  </Stage>
)
