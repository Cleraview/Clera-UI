import type React from 'react'
import type { IconType } from 'react-icons'
import { FiBarChart2, FiLayers, FiSettings, FiUsers } from 'react-icons/fi'
import { LuHouse } from 'react-icons/lu'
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
    <span className="ml-space-xs flex min-w-0 items-center gap-space-xs text-ds-label-sm text-ds-subtle">
      <Icon className="size-3.5 shrink-0" />
      <span className="truncate">{title}</span>
    </span>
    {children}
  </div>
)

const NAV: [string, IconType][] = [
  ['home', LuHouse],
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
      'ml-px inline-block h-[1.15em] w-[1.5px] translate-y-[0.2em] bg-current motion-safe:animate-[mp-caret_1s_steps(1)_500ms_infinite]',
      className
    )}
  />
)

export const FieldText: React.FC<{
  value: string
  placeholder: string
  focused: boolean
  className?: string
}> = ({ value, placeholder, focused, className }) => (
  <span className={cn('relative', className)}>
    {value ? (
      <span className="text-ds-default">
        {value}
        {focused && <Caret key={value.length} />}
      </span>
    ) : (
      <>
        {focused && (
          <Caret className="absolute top-1/2 left-0 ml-0 -translate-y-1/2 text-ds-default" />
        )}
        <span className="text-ds-subtle">{placeholder}</span>
      </>
    )}
  </span>
)
