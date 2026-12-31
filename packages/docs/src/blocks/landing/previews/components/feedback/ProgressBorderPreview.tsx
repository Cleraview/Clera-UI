import type React from 'react'
import { Stage } from '@/blocks/landing/previews/_parts/Stage'

export const ProgressBorderPreview: React.FC = () => (
  <Stage>
    <span className="relative">
      <svg
        className="absolute -inset-1 size-[calc(100%+8px)]"
        viewBox="0 0 136 48"
        fill="none"
        aria-hidden
      >
        <rect
          x="1.5"
          y="1.5"
          width="133"
          height="45"
          rx="12"
          pathLength={1}
          className="mp-anim mp-draw stroke-(--background-color-ds-primary-bold)"
          strokeWidth="3"
        />
      </svg>
      <span className="flex h-10 w-32 items-center justify-center rounded-lg bg-ds-elevation-surface-raised text-ds-label-sm text-ds-default">
        Uploading
      </span>
    </span>
  </Stage>
)
