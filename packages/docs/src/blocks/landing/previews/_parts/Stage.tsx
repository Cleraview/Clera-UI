import type React from 'react'
import { cn } from '@ui/utils/tailwind'

export const Stage: React.FC<{
  className?: string
  children: React.ReactNode
}> = ({ className, children }) => (
  <span
    className={cn(
      'absolute inset-0 flex items-center justify-center p-space-md',
      className
    )}
  >
    {children}
  </span>
)

export const Line: React.FC<{
  width: string
  className?: string
  style?: React.CSSProperties
}> = ({ width, className, style }) => (
  <span
    className={cn(
      'block h-2 shrink-0 rounded-full bg-ds-neutral-subtle-pressed',
      className
    )}
    style={{ width, ...style }}
  />
)

export const Panel: React.FC<{
  className?: string
  style?: React.CSSProperties
  children: React.ReactNode
}> = ({ className, style, children }) => (
  <span
    className={cn(
      'flex flex-col rounded-lg border border-ds-default bg-ds-elevation-surface-raised shadow-sm',
      className
    )}
    style={style}
  >
    {children}
  </span>
)

export const Field: React.FC<{
  className?: string
  children?: React.ReactNode
}> = ({ className, children }) => (
  <span
    className={cn(
      'flex h-8 w-44 items-center gap-space-xs rounded-md border border-ds-input bg-ds-input px-2 text-ds-label-sm text-ds-default',
      className
    )}
  >
    {children}
  </span>
)
