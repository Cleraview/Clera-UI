import type React from 'react'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Stage } from '@/blocks/landing/previews/_parts/Stage'
import { BADGES } from '@/blocks/landing/previews/components/feedback/_parts'

export const BadgePreview: React.FC = () => (
  <Stage className="gap-space-xs">
    {BADGES.map((badge, index) => (
      <span
        key={badge.label}
        className={`mp-anim mp-rise rounded-full px-2 py-0.5 text-ds-label-xs font-semibold ${badge.className}`}
        style={revealDelay(index * 150)}
      >
        {badge.label}
      </span>
    ))}
  </Stage>
)
