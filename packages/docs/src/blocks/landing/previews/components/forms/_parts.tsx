import type React from 'react'
import { FiCheck } from 'react-icons/fi'
import { cn } from '@ui/utils/tailwind'
import { revealDelay } from '@/blocks/landing/_utils/revealDelay'
import { Line, Panel } from '@/blocks/landing/previews/_parts/Stage'

export const Box: React.FC<{
  checked?: boolean
  round?: boolean
  at?: number
}> = ({ checked, round, at = 0 }) => (
  <span
    className={cn(
      'flex size-4 shrink-0 items-center justify-center border',
      round ? 'rounded-full' : 'rounded-sm',
      checked
        ? 'mp-anim mp-press border-(--background-color-ds-primary-bold) bg-ds-primary-bold text-ds-inverse'
        : 'border-ds-bold bg-ds-input'
    )}
    style={checked ? revealDelay(at) : undefined}
  >
    {checked &&
      (round ? (
        <span className="size-1.5 rounded-full bg-ds-elevation-surface" />
      ) : (
        <FiCheck className="size-3" strokeWidth={3} />
      ))}
  </span>
)

export const Choice: React.FC<{
  width: string
  checked?: boolean
  round?: boolean
  at?: number
}> = ({ width, ...box }) => (
  <span className="flex items-center gap-space-xs">
    <Box {...box} />
    <Line width={width} />
  </span>
)

export const Options: React.FC<{ at: number; active?: number }> = ({
  at,
  active = 1,
}) => (
  <Panel className="mp-anim mp-rise w-44 gap-1 p-1" style={revealDelay(at)}>
    {['70%', '55%', '62%'].map((width, index) => (
      <span
        key={width}
        className={cn(
          'flex h-6 items-center rounded px-2',
          index === active && 'bg-ds-neutral-subtle'
        )}
      >
        <Line width={width} />
      </span>
    ))}
  </Panel>
)
