import type React from 'react'
import { FiImage } from 'react-icons/fi'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Stage } from '@/blocks/landing/previews/_parts/Stage'

const SHAPES = [
  { label: '1:1', className: 'aspect-square w-12' },
  { label: '16:9', className: 'aspect-video w-24' },
  { label: '3:4', className: 'aspect-[3/4] w-10' },
]

export const AspectRatioPreview: React.FC = () => (
  <Stage>
    <span className="flex items-end gap-space-sm">
      {SHAPES.map((shape, index) => (
        <span
          key={shape.label}
          className="mp-anim mp-rise flex flex-col items-center gap-1 text-ds-label-xs font-semibold text-ds-subtle"
          style={revealDelay(index * 150)}
        >
          <span
            className={`flex items-center justify-center rounded-md border border-ds-default bg-ds-neutral ${shape.className}`}
          >
            <FiImage className="size-4" />
          </span>
          {shape.label}
        </span>
      ))}
    </span>
  </Stage>
)
