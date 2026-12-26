'use client'

import React, { useMemo } from 'react'
import { useDocsIndex } from '@/blocks/landing/_hooks/useDocsIndex'
import { landingOverviews } from '@/blocks/landing/_utils/landingOverviews'
import { LandingCard } from '@/blocks/landing/LandingCard'

export const NextSteps: React.FC = () => {
  const { index } = useDocsIndex()
  const pages = useMemo(() => (index ? landingOverviews(index) : []), [index])

  return (
    <div className="sb-unstyled my-space-lg">
      <ul className="m-0 grid list-none grid-cols-1 gap-2 p-0 sm:grid-cols-2">
        {pages.map(page => (
          <li key={page.id} className="m-0 p-0">
            <LandingCard page={page} />
          </li>
        ))}
      </ul>
    </div>
  )
}
