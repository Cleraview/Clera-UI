import React from 'react'
import type { LandingGroup } from './_utils/groupPages'
import { LandingCard } from './LandingCard'

export interface LandingSectionProps {
  group: LandingGroup
  code?: boolean
}

export const LandingSection: React.FC<LandingSectionProps> = ({
  group,
  code,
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
      <ul className="m-0 grid list-none grid-cols-1 gap-2 p-0 sm:grid-cols-2 lg:grid-cols-3">
        {group.pages.map(page => (
          <li key={page.id} className="m-0 p-0">
            <LandingCard page={page} code={code} />
          </li>
        ))}
      </ul>
    </section>
  )
}
