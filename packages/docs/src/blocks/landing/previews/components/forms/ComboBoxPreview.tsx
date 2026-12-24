import type React from 'react'
import { Field, Stage } from '@/blocks/landing/previews/_parts/Stage'
import { Options } from '@/blocks/landing/previews/components/forms/_parts'

export const ComboBoxPreview: React.FC = () => (
  <Stage className="flex-col gap-1">
    <Field className="border-ds-focused">
      <span className="mp-anim mp-type overflow-hidden whitespace-nowrap">
        Jak
      </span>
    </Field>
    <Options at={500} active={0} />
  </Stage>
)
