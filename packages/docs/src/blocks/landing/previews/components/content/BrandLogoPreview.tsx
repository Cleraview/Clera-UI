import type React from 'react'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Stage } from '@/blocks/landing/previews/_parts/Stage'

export const BrandLogoPreview: React.FC = () => (
  <Stage className="gap-space-sm">
    <span className="mp-anim mp-press flex size-10 items-center justify-center rounded-xl bg-ds-primary-bold text-ds-heading-md text-ds-inverse">
      C
    </span>
    <span
      className="mp-anim mp-fade text-ds-heading-lg text-ds-default"
      style={revealDelay(250)}
    >
      Clera
    </span>
  </Stage>
)
