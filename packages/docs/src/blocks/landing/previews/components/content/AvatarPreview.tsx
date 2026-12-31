import type React from 'react'
import { cn } from '@ui/utils/tailwind'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Stage } from '@/blocks/landing/previews/_parts/Stage'
import { AVATARS } from '@/blocks/landing/previews/components/content/_parts'

export const AvatarPreview: React.FC = () => (
  <Stage>
    <span className="flex -space-x-2">
      {AVATARS.map((avatar, index) => (
        <span
          key={avatar.initials}
          className={cn(
            'mp-anim mp-rise flex size-10 items-center justify-center rounded-full border-2 border-(--background-color-ds-elevation-surface-sunken) text-ds-label-sm font-semibold text-ds-default',
            avatar.className
          )}
          style={revealDelay(index * 150)}
        >
          {avatar.initials}
        </span>
      ))}
    </span>
  </Stage>
)
