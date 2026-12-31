'use client'

import React from 'react'
import { useLandingPages } from '@/blocks/landing/_hooks/useLandingPages'
import {
  type LandingLayout,
  LandingSection,
} from '@/blocks/landing/LandingSection'

export interface LandingIndexProps {
  group: string
  depth?: number
  code?: boolean
  layout?: LandingLayout
}

export const LandingIndex: React.FC<LandingIndexProps> = ({
  group,
  depth,
  code,
  layout,
}) => {
  const { groups, failed } = useLandingPages(group, depth)

  if (failed)
    return (
      <p className="sb-unstyled text-ds-body-lg text-ds-subtle">
        The page list could not be loaded. Use the sidebar to browse {group}.
      </p>
    )
  if (!groups) return <div aria-busy="true" className="min-h-96" />

  return (
    <div className="sb-unstyled">
      {groups.map(item => (
        <LandingSection
          key={item.id}
          group={item}
          code={code}
          layout={layout}
        />
      ))}
    </div>
  )
}
