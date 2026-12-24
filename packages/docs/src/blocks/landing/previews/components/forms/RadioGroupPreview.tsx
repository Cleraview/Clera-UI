import type React from 'react'
import { Stage } from '@/blocks/landing/previews/_parts/Stage'
import { Choice } from '@/blocks/landing/previews/components/forms/_parts'

export const RadioGroupPreview: React.FC = () => (
  <Stage>
    <span className="flex flex-col gap-space-sm">
      <Choice width="80px" round />
      <Choice width="96px" round checked at={350} />
      <Choice width="64px" round />
    </span>
  </Stage>
)
