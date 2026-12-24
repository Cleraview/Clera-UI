import type React from 'react'
import { Stage } from '@/blocks/landing/previews/_parts/Stage'
import { Choice } from '@/blocks/landing/previews/components/forms/_parts'

export const RadioPreview: React.FC = () => (
  <Stage>
    <Choice width="96px" round checked at={300} />
  </Stage>
)
