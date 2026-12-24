import type React from 'react'
import { cn } from '@ui/utils/tailwind'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'

export const Message: React.FC<{
  mine?: boolean
  width: string
  at: number
}> = ({ mine, width, at }) => (
  <span
    className={cn(
      'mp-anim mp-rise block h-6 rounded-2xl',
      mine
        ? 'self-end rounded-br-sm bg-ds-primary-bold'
        : 'self-start rounded-bl-sm bg-ds-neutral-subtle-pressed'
    )}
    style={{ width, ...revealDelay(at) }}
  />
)

export const REACTIONS = ['👍', '❤️', '😂', '🎉', '👀']
