import type React from 'react'
import { FiUploadCloud } from 'react-icons/fi'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Line, Stage } from '@/blocks/landing/previews/_parts/Stage'

export const UploadPreview: React.FC = () => (
  <Stage>
    <span className="flex w-52 flex-col items-center gap-space-xs rounded-lg border border-dashed border-ds-bold p-space-sm">
      <FiUploadCloud className="mp-anim mp-rise size-5 text-ds-subtle" />
      <Line width="55%" />
      <span className="mt-1 flex w-full items-center gap-space-xs rounded-md bg-ds-elevation-surface-raised px-2 py-1.5">
        <Line width="30%" />
        <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-ds-neutral">
          <span
            className="mp-anim mp-stream block h-full origin-left rounded-full bg-ds-primary-bold"
            style={revealDelay(300)}
          />
        </span>
      </span>
    </span>
  </Stage>
)
