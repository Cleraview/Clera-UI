import type React from 'react'
import { FiX } from 'react-icons/fi'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Field, Stage } from '@/blocks/landing/previews/_parts/Stage'

export const TagInputPreview: React.FC = () => (
  <Stage>
    <Field className="h-auto w-52 flex-wrap py-1.5">
      {['design', 'react', 'a11y'].map((tag, index) => (
        <span
          key={tag}
          className="mp-anim mp-rise flex items-center gap-0.5 rounded bg-ds-neutral px-1.5 text-ds-label-xs text-ds-default"
          style={revealDelay(index * 250)}
        >
          {tag}
          <FiX className="size-2.5" />
        </span>
      ))}
    </Field>
  </Stage>
)
