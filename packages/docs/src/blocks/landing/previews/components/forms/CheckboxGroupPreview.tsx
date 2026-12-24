import type React from 'react'
import { Stage } from '@/blocks/landing/previews/_parts/Stage'
import { Choice } from '@/blocks/landing/previews/components/forms/_parts'

export const CheckboxGroupPreview: React.FC = () => (
  <Stage>
    <span className="flex flex-col gap-space-sm">
      <Choice width="88px" checked at={200} />
      <Choice width="72px" />
      <Choice width="96px" checked at={550} />
    </span>
  </Stage>
)
