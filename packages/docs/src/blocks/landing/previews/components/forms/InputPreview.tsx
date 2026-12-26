import type React from 'react'
import { Field, Stage } from '@/blocks/landing/previews/_parts/Stage'

export const InputPreview: React.FC = () => (
  <Stage>
    <Field className="border-ds-focused">
      <span className="mp-anim mp-type overflow-hidden whitespace-nowrap">
        Ada Lovelace
      </span>
      <span className="mp-anim mp-caret -ml-1 h-4 w-px bg-ds-primary-bold" />
    </Field>
  </Stage>
)
