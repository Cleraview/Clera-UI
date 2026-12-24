import type React from 'react'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Stage } from '@/blocks/landing/previews/_parts/Stage'
import { C } from '@/blocks/landing/previews/charts/_parts'

export const LineMatrixPreview: React.FC = () => (
  <Stage>
    <span className="grid grid-cols-3 gap-1.5">
      {Array.from({ length: 6 }, (_, i) => (
        <span
          key={i}
          className="flex h-12 w-16 items-center rounded-md border border-ds-default bg-ds-elevation-surface-raised px-1"
        >
          <svg viewBox="0 0 60 30" className="w-full" fill="none" aria-hidden>
            <path
              d={`M2 ${22 - (i % 3) * 3} C 15 ${8 + i * 2}, 25 ${24 - i}, 35 ${14 + (i % 2) * 6} S 52 ${6 + i}, 58 ${10 + (i % 3) * 4}`}
              pathLength={1}
              stroke={C[i % 4]}
              strokeWidth="2"
              strokeLinecap="round"
              className="mp-anim mp-draw"
              style={revealDelay(i * 120)}
            />
          </svg>
        </span>
      ))}
    </span>
  </Stage>
)
