import React from 'react'
import { cn } from '@ui/utils/tailwind'
import type { LandingGroup } from '@/blocks/landing/_utils/groupPages'
import { LandingCard } from '@/blocks/landing/LandingCard'

export type LandingLayout = 'grid' | 'fit'

export interface LandingSectionProps {
  group: LandingGroup
  code?: boolean
  layout?: LandingLayout
}

const COLUMNS = {
  grid: 'sm:grid-cols-2 lg:grid-cols-3',
  one: '',
  two: 'sm:grid-cols-2',
}

const columnsOf = (layout: LandingLayout, count: number) => {
  if (layout === 'grid') return COLUMNS.grid
  if (count === 1) return COLUMNS.one
  return count === 2 ? COLUMNS.two : COLUMNS.grid
}

export const LandingSection: React.FC<LandingSectionProps> = ({
  group,
  code,
  layout = 'grid',
}) => {
  const headingId = `landing-${group.id}`
  return (
    <section aria-labelledby={headingId} className="sb-unstyled mt-space-3xl">
      <h2
        id={headingId}
        className="mb-space-md text-heading-xl font-bold text-ds-default"
      >
        {group.label}
      </h2>
      <ul
        className={cn(
          'm-0 grid list-none grid-cols-1 gap-space-md p-0 sm:gap-2',
          columnsOf(layout, group.pages.length)
        )}
      >
        {group.pages.map(page => (
          <li key={page.id} className="m-0 p-0">
            <LandingCard page={page} code={code} />
          </li>
        ))}
      </ul>
    </section>
  )
}
