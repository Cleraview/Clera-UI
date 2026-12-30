import type React from 'react'
import type { IconType } from 'react-icons'
import {
  FiBell,
  FiCreditCard,
  FiHelpCircle,
  FiInbox,
  FiPieChart,
  FiSearch,
  FiSettings,
  FiUsers,
} from 'react-icons/fi'
import { LuHouse } from 'react-icons/lu'
import { cn } from '@clera/ui/utils'
import anthony from '~/assets/people/anthony-white.jpg'
import daniela from '~/assets/people/daniela-moore.jpg'
import james from '~/assets/people/james-carter.jpg'
import sarah from '~/assets/people/sarah-corneli.jpg'

export const PEOPLE = {
  daniela: daniela.src,
  james: james.src,
  sarah: sarah.src,
  anthony: anthony.src,
}

export const Photo: React.FC<{
  person: keyof typeof PEOPLE
  className?: string
}> = ({ person, className }) => (
  <img
    src={PEOPLE[person]}
    alt=""
    width={80}
    height={80}
    loading="lazy"
    decoding="async"
    className={cn('shrink-0 rounded-full object-cover', className)}
  />
)

export const DESIGN = { width: 1040, height: 620 }

const NAV: [string, IconType][] = [
  ['Home', LuHouse],
  ['Analytics', FiPieChart],
  ['Customers', FiUsers],
  ['Inbox', FiInbox],
  ['Billing', FiCreditCard],
]

export const NavList: React.FC<{ active: string }> = ({ active }) => (
  <div className="flex w-52 shrink-0 flex-col gap-0.5 border-r border-ds-default p-space-sm">
    <span className="px-space-sm pt-space-xs pb-space-sm text-ds-heading-md text-ds-default">
      Workspace
    </span>
    {NAV.map(([label, Icon]) => (
      <span
        key={label}
        className={cn(
          'flex items-center gap-space-sm rounded-md px-space-sm py-1.5 text-ds-label-md text-ds-subtle',
          label === active && 'bg-ds-discovery font-semibold text-ds-discovery'
        )}
      >
        <Icon className="size-4" />
        {label}
      </span>
    ))}
    <span className="my-space-xs border-t border-ds-default" />
    <span
      className={cn(
        'flex items-center gap-space-sm rounded-md px-space-sm py-1.5 text-ds-label-md text-ds-subtle',
        active === 'Settings' &&
          'bg-ds-discovery font-semibold text-ds-discovery'
      )}
    >
      <FiSettings className="size-4" />
      Settings
    </span>
  </div>
)

export const AppFrame: React.FC<{
  page: string
  sidebar: React.ReactNode
  children: React.ReactNode
}> = ({ page, sidebar, children }) => (
  <>
    <div className="flex h-12 shrink-0 items-center gap-space-sm border-b border-ds-default px-space-md">
      <span className="text-ds-heading-md font-extrabold tracking-tight text-ds-default">
        Northwind
      </span>
      <span className="text-ds-label-md text-ds-subtle">/ {page}</span>
      <span className="ml-auto flex w-56 items-center gap-space-xs rounded-md border border-ds-default px-space-sm py-1 text-ds-label-sm text-ds-subtle">
        <FiSearch className="size-3.5" />
        Search
        <span className="ml-auto rounded border border-ds-default px-1 text-ds-label-xs">
          /
        </span>
      </span>
      <FiHelpCircle className="size-4 text-ds-subtle" />
      <FiBell className="size-4 text-ds-subtle" />
      <Photo person="daniela" className="size-7" />
    </div>
    <div className="flex min-h-0 flex-1">
      {sidebar}
      <div className="relative min-w-0 flex-1 overflow-hidden bg-ds-elevation-surface-sunken">
        {children}
      </div>
    </div>
  </>
)

export const Card: React.FC<
  React.HTMLAttributes<HTMLDivElement> & {
    target?: string
    padding?: 'none' | 'sm' | 'md'
  }
> = ({ target, padding = 'md', className, children, ...props }) => (
  <div
    data-demo-target={target}
    className={cn(
      'rounded-xl border border-ds-default bg-ds-elevation-surface',
      padding === 'sm' && 'p-space-sm',
      padding === 'md' && 'p-space-md',
      className
    )}
    {...props}
  >
    {children}
  </div>
)
