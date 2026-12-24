import type React from 'react'
import { cn } from '@ui/utils/tailwind'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'

export const Frame: React.FC<{
  className?: string
  children: React.ReactNode
}> = ({ className, children }) => (
  <span
    className={cn(
      'grid h-28 w-52 gap-1 rounded-lg border border-ds-default bg-ds-elevation-surface-raised p-1 shadow-sm',
      className
    )}
  >
    {children}
  </span>
)

export const Block: React.FC<{
  at: number
  className?: string
  style?: React.CSSProperties
}> = ({ at, className, style }) => (
  <span
    className={cn(
      'mp-anim mp-fade block rounded-sm bg-ds-neutral-subtle-pressed',
      className
    )}
    style={{ ...style, ...revealDelay(at) }}
  />
)

export const GRID_ROWS = [
  [4, 4, 4],
  [8, 4],
  [3, 3, 3, 3],
]
