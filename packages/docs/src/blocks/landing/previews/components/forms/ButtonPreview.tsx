import type React from 'react'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Stage } from '@/blocks/landing/previews/_parts/Stage'

export const ButtonPreview: React.FC = () => (
  <Stage className="gap-space-sm">
    <span className="relative">
      <span
        className="mp-anim mp-ring absolute inset-0 rounded-full border-2 border-(--background-color-ds-primary-bold) opacity-0"
        style={revealDelay(400)}
      />
      <span
        className="mp-anim mp-press relative block rounded-full bg-ds-primary-bold px-space-md py-1.5 text-ds-label-sm text-ds-inverse"
        style={revealDelay(400)}
      >
        Save
      </span>
    </span>
    <span className="rounded-full border border-ds-bold px-space-md py-1.5 text-ds-label-sm text-ds-default">
      Cancel
    </span>
  </Stage>
)
