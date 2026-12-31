'use client'

import React, { useState } from 'react'
import { Button } from '@ui/components/button'
import type { ComponentPage, Release } from '@/utils/changelog/changelogData'
import { groupByYear } from '@/blocks/changelog/_utils/groupByYear'
import { ReleaseCard } from '@/blocks/changelog/ReleaseCard'

export const RELEASES_PER_PAGE = 8

export interface ReleasesPanelProps {
  releases: Release[]
  pages: Record<string, ComponentPage>
  filtering: boolean
}

export const ReleasesPanel: React.FC<ReleasesPanelProps> = ({
  releases,
  pages,
  filtering,
}) => {
  const [visible, setVisible] = useState(RELEASES_PER_PAGE)
  const shown = filtering ? releases : releases.slice(0, visible)

  if (!releases.length)
    return (
      <p className="m-0 text-ds-body-md text-ds-subtle">
        No releases have been published yet.
      </p>
    )

  return (
    <div className="flex min-w-0 flex-col gap-space-2xl">
      {groupByYear(shown).map(({ year, releases: items }, yearIndex) => (
        <section
          key={year}
          aria-labelledby={`changelog-${year}`}
          className="flex flex-col gap-space-md"
        >
          <h2
            id={`changelog-${year}`}
            className="m-0 text-ds-heading-lg font-semibold text-ds-default"
          >
            {year}
          </h2>
          {items.map((release, releaseIndex) => (
            <ReleaseCard
              key={release.id}
              release={release}
              pages={pages}
              defaultOpen={yearIndex === 0 && releaseIndex === 0}
              forceOpen={filtering}
            />
          ))}
        </section>
      ))}
      {shown.length < releases.length && (
        <Button
          variant="outlineSecondary"
          className="self-start"
          onClick={() => setVisible(count => count + RELEASES_PER_PAGE)}
        >
          Show older releases
        </Button>
      )}
    </div>
  )
}
