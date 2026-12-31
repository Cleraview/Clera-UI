import type React from 'react'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Stage } from '@/blocks/landing/previews/_parts/Stage'
import { Trigger } from '@/blocks/landing/previews/components/overlays/_parts'

export const TooltipPreview: React.FC = () => (
  <Stage className="flex-col gap-1.5">
    <span
      className="mp-anim mp-rise rounded-md bg-ds-neutral-bold px-2 py-1 text-ds-label-xs text-ds-inverse"
      style={revealDelay(350)}
    >
      Copy link
    </span>
    <Trigger label="Share" />
  </Stage>
)
