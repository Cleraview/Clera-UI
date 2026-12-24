import type React from 'react'
import { FiChevronDown } from 'react-icons/fi'
import { Field, Line, Stage } from '@/blocks/landing/previews/_parts/Stage'
import { Options } from '@/blocks/landing/previews/components/forms/_parts'

export const SelectPreview: React.FC = () => (
  <Stage className="flex-col gap-1">
    <Field className="justify-between">
      <Line width="50%" />
      <FiChevronDown className="size-4 text-ds-subtle" />
    </Field>
    <Options at={250} />
  </Stage>
)
