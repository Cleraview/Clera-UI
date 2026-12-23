import type React from 'react'
import type { IconType } from 'react-icons'
import {
  FiBarChart2,
  FiGrid,
  FiLayers,
  FiSettings,
  FiUsers,
} from 'react-icons/fi'
import { cn } from '@clera/ui/utils'

export const WINDOW =
  'absolute flex flex-col overflow-hidden rounded-xl border border-ds-default bg-ds-elevation-surface text-ds-default shadow-ds-elevation-overlay'

export const WindowBar: React.FC<{
  title: string
  icon: IconType
  children?: React.ReactNode
}> = ({ title, icon: Icon, children }) => (
  <div className="flex shrink-0 items-center gap-space-sm border-b border-ds-default px-space-md py-space-sm">
    <span className="flex gap-1.5">
      <span className="size-2.5 rounded-full bg-ds-destructive-bold" />
      <span className="size-2.5 rounded-full bg-ds-warning-bold" />
      <span className="size-2.5 rounded-full bg-ds-success-bold" />
    </span>
    <span className="ml-space-xs flex min-w-0 items-center gap-space-xs text-label-sm text-ds-subtle">
      <Icon className="size-3.5 shrink-0" />
      <span className="truncate">{title}</span>
    </span>
    {children}
  </div>
)

const NAV: [string, IconType][] = [
  ['grid', FiGrid],
  ['charts', FiBarChart2],
  ['people', FiUsers],
  ['settings', FiSettings],
]

export const AppSidebar: React.FC<{ active: number }> = ({ active }) => (
  <div className="flex w-12 shrink-0 flex-col items-center gap-space-sm border-r border-ds-default bg-ds-elevation-surface-sunken py-space-md sm:w-14">
    <span className="mb-space-xs flex size-8 items-center justify-center rounded-lg bg-ds-primary-bold text-ds-inverse">
      <FiLayers className="size-4" />
    </span>
    {NAV.map(([name, Icon], index) => (
      <span
        key={name}
        className={cn(
          'flex size-8 items-center justify-center rounded-lg text-ds-subtle',
          index === active && 'bg-ds-primary text-ds-primary'
        )}
      >
        <Icon className="size-4" />
      </span>
    ))}
  </div>
)

export const Caret: React.FC<{ className?: string }> = ({ className }) => (
  <span
    className={cn(
      'ml-0.5 inline-block h-[1.1em] w-[0.55em] translate-y-[0.15em] bg-current motion-safe:animate-[mp-caret_1s_steps(1)_500ms_infinite]',
      className
    )}
  />
)
