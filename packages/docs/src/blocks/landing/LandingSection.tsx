import React from 'react'
import { cn } from '@ui/utils/tailwind'
import type { LandingGroup } from '@/blocks/landing/_utils/groupPages'
import { LandingCard } from '@/blocks/landing/LandingCard'
import { columnsOf } from '@/blocks/landing/_utils/columnsOf'

export type LandingLayout = 'grid' | 'fit'

export interface LandingSectionProps {
  group: LandingGroup
  code?: boolean
  layout?: LandingLayout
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
        className="mb-space-md text-ds-heading-xl font-bold text-ds-default"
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
