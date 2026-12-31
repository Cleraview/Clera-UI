import type React from 'react'
import { FiSearch } from 'react-icons/fi'
import { cn } from '@ui/utils/tailwind'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Line, Panel } from '@/blocks/landing/previews/_parts/Stage'

export const Scrim: React.FC<{ at?: number; className?: string }> = ({
  at = 0,
  className,
}) => (
  <span
    className={cn('mp-anim mp-fade absolute inset-0 bg-ds-scrim', className)}
    style={revealDelay(at)}
  />
)

export const MenuList: React.FC<{
  at: number
  rows?: number
  active?: number
}> = ({ at, rows = 4, active = 1 }) => (
  <Panel className="mp-anim mp-rise w-36 gap-0.5 p-1" style={revealDelay(at)}>
    {Array.from({ length: rows }, (_, index) => (
      <span
        key={index}
        className={cn(
          'flex h-5 items-center rounded px-2',
          index === active && 'bg-ds-neutral-subtle'
        )}
      >
        <Line width={`${50 + ((index * 17) % 35)}%`} />
      </span>
    ))}
  </Panel>
)

export const Trigger: React.FC<{ label: string; at?: number }> = ({
  label,
  at = 0,
}) => (
  <span
    className="mp-anim mp-press rounded-md border border-ds-bold bg-ds-elevation-surface px-space-sm py-1 text-ds-label-sm text-ds-default"
    style={revealDelay(at)}
  >
    {label}
  </span>
)

export const SearchPanel: React.FC<{ query: string; tree?: boolean }> = ({
  query,
  tree,
}) => (
  <Panel className="w-52 gap-1 p-1.5">
    <span className="flex h-6 items-center gap-1.5 border-b border-ds-default px-1 pb-1 text-ds-label-xs text-ds-default">
      <FiSearch className="size-3 text-ds-subtle" />
      <span className="mp-anim mp-type overflow-hidden whitespace-nowrap">
        {query}
      </span>
    </span>
    {[0, 1, 2].map(index => (
      <span
        key={index}
        className={cn(
          'mp-anim mp-rise flex h-5 items-center gap-1 rounded px-1',
          index === 0 && 'bg-ds-neutral-subtle',
          tree && index > 0 && 'ml-3 border-l border-ds-default pl-2'
        )}
        style={revealDelay(700 + index * 150)}
      >
        <Line width={`${70 - index * 12}%`} />
      </span>
    ))}
  </Panel>
)
