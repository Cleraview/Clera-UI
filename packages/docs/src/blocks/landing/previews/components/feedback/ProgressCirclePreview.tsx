import type React from 'react'
import { Stage } from '@/blocks/landing/previews/_parts/Stage'

export const ProgressCirclePreview: React.FC = () => (
  <Stage>
    <span className="relative flex size-20 items-center justify-center">
      <svg
        className="absolute inset-0 -rotate-90"
        viewBox="0 0 40 40"
        aria-hidden
      >
        <circle
          cx="20"
          cy="20"
          r="16"
          fill="none"
          strokeWidth="4"
          className="stroke-(--background-color-ds-neutral)"
        />
        <circle
          cx="20"
          cy="20"
          r="16"
          fill="none"
          strokeWidth="4"
          strokeLinecap="round"
          pathLength={1}
          style={{ strokeDasharray: '0.72 1' }}
          className="mp-anim mp-draw stroke-(--background-color-ds-primary-bold)"
        />
      </svg>
      <span className="text-ds-label-sm font-semibold text-ds-default">
        72%
      </span>
    </span>
  </Stage>
)
