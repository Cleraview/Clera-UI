import type React from 'react'
import { FiChevronLeft, FiChevronRight, FiImage } from 'react-icons/fi'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Stage } from '@/blocks/landing/previews/_parts/Stage'

export const LightboxPreview: React.FC = () => (
  <Stage>
    <span className="absolute inset-0 bg-ds-neutral-bold" />
    <span className="relative flex items-center gap-space-sm text-ds-inverse">
      <FiChevronLeft className="size-4" />
      <span
        className="mp-anim mp-fade flex h-24 w-36 items-center justify-center rounded bg-ds-gray-bolder"
        style={revealDelay(200)}
      >
        <FiImage className="size-6 text-ds-inverse" />
      </span>
      <FiChevronRight className="size-4" />
    </span>
  </Stage>
)
