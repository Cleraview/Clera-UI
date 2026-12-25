import type React from 'react'
import { cn } from '@ui/utils/tailwind'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Stage } from '@/blocks/landing/previews/_parts/Stage'

export const AnimatePreview: React.FC = () => (
  <Stage className="gap-space-sm">
    {['mp-rise', 'mp-grow', 'mp-fade'].map((motion, index) => (
      <span
        key={motion}
        className={cn(
          'mp-anim size-10 origin-bottom rounded-lg bg-ds-primary-bold',
          motion,
          index === 1 && 'bg-ds-discovery-bold',
          index === 2 && 'bg-ds-success-bold'
        )}
        style={revealDelay(index * 200)}
      />
    ))}
  </Stage>
)
