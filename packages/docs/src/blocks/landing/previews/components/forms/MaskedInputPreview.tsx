import type React from 'react'
import { Field, Stage } from '@/blocks/landing/previews/_parts/Stage'

export const MaskedInputPreview: React.FC = () => (
  <Stage>
    <Field className="font-(family-name:--font-code)">
      <span className="mp-anim mp-type overflow-hidden whitespace-nowrap">
        (555) 010-4477
      </span>
      <span className="text-ds-subtlest">-</span>
    </Field>
  </Stage>
)
