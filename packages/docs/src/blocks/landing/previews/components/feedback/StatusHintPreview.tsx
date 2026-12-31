import type React from 'react'
import { RiAlertFill, RiArrowDownSLine } from 'react-icons/ri'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Line, Stage } from '@/blocks/landing/previews/_parts/Stage'

export const StatusHintPreview: React.FC = () => (
  <Stage>
    <span className="flex w-48 flex-col items-start gap-1.5">
      <span className="flex items-center gap-1.5 rounded-md bg-ds-warning px-2 py-1 text-ds-label-sm font-semibold text-ds-default">
        <RiAlertFill className="size-3.5 text-(--fill-ds-icon-warning)" />
        Out of date
        <RiArrowDownSLine className="size-3.5" />
      </span>
      <span
        className="mp-anim mp-rise flex w-full flex-col gap-1.5 rounded-lg border border-ds-default bg-ds-elevation-surface p-space-sm shadow-(--shadow-ds-elevation-overlay)"
        style={revealDelay(200)}
      >
        <Line width="60%" className="bg-ds-neutral-bold" />
        <Line width="90%" />
      </span>
    </span>
  </Stage>
)
