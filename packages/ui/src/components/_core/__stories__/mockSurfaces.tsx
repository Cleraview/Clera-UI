import React from 'react'
import { Skeleton } from '@/components/skeleton'
import { cn } from '@/utils/tailwind'

export function MockPage({
  children,
  banner,
  className,
}: {
  children?: React.ReactNode
  banner?: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'relative isolate min-h-72 overflow-hidden rounded-md border border-ds-default bg-ds-elevation-surface',
        className
      )}
    >
      {banner}
      <div className="flex flex-col gap-space-sm p-space-lg">
        <Skeleton className="h-5 w-40 animate-none" />
        <Skeleton className="h-3 w-full animate-none" />
        <Skeleton className="h-3 w-5/6 animate-none" />
        <Skeleton className="h-3 w-2/3 animate-none" />
        <div className="mt-space-sm grid grid-cols-3 gap-space-sm">
          <Skeleton className="h-16 animate-none" />
          <Skeleton className="h-16 animate-none" />
          <Skeleton className="h-16 animate-none" />
        </div>
      </div>
      {children}
    </div>
  )
}

export function MockScrim({
  children,
  align = 'center',
}: {
  children: React.ReactNode
  align?: 'center' | 'top' | 'end' | 'start'
}) {
  return (
    <div
      className={cn(
        'absolute inset-0 flex bg-ds-elevation-surface-overlay p-space-lg backdrop-blur-ds-overlay',
        align === 'center' && 'items-center justify-center',
        align === 'top' && 'items-start justify-center',
        align === 'end' && 'justify-end p-0',
        align === 'start' && 'justify-start p-0'
      )}
    >
      {children}
    </div>
  )
}

export function MockPanel({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'rounded-lg border border-ds-default bg-ds-elevation-surface p-space-md text-ds-default shadow-ds-elevation-overlay',
        className
      )}
    >
      {children}
    </div>
  )
}

export function MockMenu({
  items,
  className,
}: {
  items: Array<
    | {
        label: string
        icon?: React.ReactNode
        danger?: boolean
        active?: boolean
        shortcut?: string
      }
    | '-'
  >
  className?: string
}) {
  return (
    <MockPanel className={cn('flex min-w-44 flex-col p-space-xs', className)}>
      {items.map((item, index) =>
        item === '-' ? (
          <span
            key={index}
            className="my-space-xs border-t border-ds-default"
          />
        ) : (
          <span
            key={item.label}
            className={cn(
              'flex items-center gap-space-sm rounded-sm px-space-sm py-1.5 text-ds-body-md',
              item.active && 'bg-ds-neutral-subtle-hovered',
              item.danger ? 'text-ds-destructive' : 'text-ds-default'
            )}
          >
            {item.icon}
            <span className="flex-1">{item.label}</span>
            {item.shortcut ? (
              <span className="text-ds-body-sm text-ds-subtlest">
                {item.shortcut}
              </span>
            ) : null}
          </span>
        )
      )}
    </MockPanel>
  )
}
