import type React from 'react'
import { FiSearch } from 'react-icons/fi'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Field, Stage } from '@/blocks/landing/previews/_parts/Stage'
import { Options } from '@/blocks/landing/previews/components/forms/_parts'

export const AsyncComboBoxPreview: React.FC = () => (
  <Stage className="flex-col gap-1">
    <Field className="justify-between border-ds-focused">
      <span className="flex items-center gap-space-xs">
        <FiSearch className="size-3.5 text-ds-subtle" />
        <span className="mp-anim mp-type overflow-hidden whitespace-nowrap">
          Lon
        </span>
      </span>
      <span className="flex gap-0.5">
        {[0, 1, 2].map(index => (
          <span
            key={index}
            className="mp-anim mp-dot size-1 rounded-full bg-ds-neutral-bold"
            style={revealDelay(index * 150)}
          />
        ))}
      </span>
    </Field>
    <Options at={900} active={-1} />
  </Stage>
)
