import type React from 'react'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Stage } from '@/blocks/landing/previews/_parts/Stage'

export const SwitchPreview: React.FC = () => (
  <Stage>
    <span
      className="mp-anim mp-track flex h-7 w-12 items-center rounded-full bg-ds-primary-bold p-1"
      style={revealDelay(300)}
    >
      <span
        className="mp-anim mp-knob-lg ml-auto size-5 rounded-full bg-ds-elevation-surface shadow-sm"
        style={revealDelay(300)}
      />
    </span>
  </Stage>
)
