'use client'

import React from 'react'
import { useLandingPages } from './_hooks/useLandingPages'
import { LandingSection } from './LandingSection'

export interface LandingIndexProps {
  group: string
  code?: boolean
}

export const LandingIndex: React.FC<LandingIndexProps> = ({ group, code }) => {
  const { groups, failed } = useLandingPages(group)

  if (failed)
    return (
      <p className="sb-unstyled text-body-lg text-ds-subtle">
        The page list could not be loaded. Use the sidebar to browse {group}.
      </p>
    )
  if (!groups) return <div aria-busy="true" className="min-h-96" />

  return (
    <div className="sb-unstyled">
      {groups.map(item => (
        <LandingSection key={item.id} group={item} code={code} />
      ))}
    </div>
  )
}
