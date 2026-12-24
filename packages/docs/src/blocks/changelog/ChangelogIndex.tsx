'use client'

import React, { useMemo } from 'react'
import { Button } from '@ui/components/button'
import { Skeleton } from '@ui/components/skeleton'
import { useChangelog } from '@/blocks/changelog/_hooks/useChangelog'
import { useChangelogFilters } from '@/blocks/changelog/_hooks/useChangelogFilters'
import { useChangelogTab } from '@/blocks/changelog/_hooks/useChangelogTab'
import {
  countChanges,
  filterChangelog,
  isFiltering,
} from '@/blocks/changelog/_utils/filterChangelog'
import { componentOptions } from '@/blocks/changelog/_utils/componentOptions'
import { packagesOf } from '@/blocks/changelog/_utils/packagesOf'
import { ChangelogFilters } from '@/blocks/changelog/ChangelogFilters'
import { ChangelogTabs } from '@/blocks/changelog/ChangelogTabs'
import { ReleasesPanel } from '@/blocks/changelog/ReleasesPanel'
import { UpcomingPanel } from '@/blocks/changelog/UpcomingPanel'
import { LandingNotices } from '@/blocks/landing/LandingNotices'

const plural = (count: number, word: string) =>
  `${count} ${word}${count === 1 ? '' : 's'}`

export const ChangelogIndex: React.FC = () => {
  const { changelog, failed } = useChangelog()
  const { filter, update, reset } = useChangelogFilters()
  const { tab, select } = useChangelogTab()
  const filtering = isFiltering(filter)

  const filtered = useMemo(
    () => (changelog ? filterChangelog(changelog, filter) : null),
    [changelog, filter]
  )
  const components = useMemo(
    () => (changelog ? componentOptions(changelog) : []),
    [changelog]
  )

  if (failed)
    return (
      <p className="sb-unstyled text-body-md text-ds-subtle">
        The changelog could not be loaded.
      </p>
    )

  if (!changelog || !filtered)
    return (
      <div className="sb-unstyled flex flex-col gap-space-md" aria-busy>
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    )

  const hasUpcoming = changelog.upcoming.length > 0
  const releaseChanges = countChanges({ ...filtered, upcoming: [] })
  const counts = {
    releases: releaseChanges,
    upcoming: filtered.upcoming.length,
  }
  const other = tab === 'releases' ? 'upcoming' : 'releases'
  const preferred =
    filtering && counts[tab] === 0 && counts[other] > 0 ? other : tab
  const active = hasUpcoming ? preferred : 'releases'
  const shownChanges =
    active === 'upcoming' ? filtered.upcoming.length : releaseChanges

  const status = filtering
    ? `${plural(shownChanges, 'change')} ${shownChanges === 1 ? 'matches' : 'match'} your filters`
    : active === 'upcoming'
      ? `${plural(filtered.upcoming.length, 'upcoming change')}`
      : `${plural(filtered.releases.length, 'release')}`

  const panel =
    filtering && shownChanges === 0 ? (
      <div className="flex flex-col items-start gap-space-sm rounded-2xl border border-dashed border-ds-default p-space-lg">
        <p className="m-0 text-body-md text-ds-default">
          No changes match these filters.
        </p>
        <Button size="sm" variant="outlineSecondary" onClick={reset}>
          Clear filters
        </Button>
      </div>
    ) : active === 'upcoming' ? (
      <UpcomingPanel
        entries={filtered.upcoming}
        pages={changelog.components}
        expanded={filtering}
      />
    ) : (
      <ReleasesPanel
        releases={filtered.releases}
        pages={changelog.components}
        filtering={filtering}
      />
    )

  return (
    <div className="sb-unstyled flex flex-col gap-space-lg">
      <LandingNotices group="Changelog" />
      <ChangelogFilters
        filter={filter}
        packages={packagesOf(changelog)}
        releases={changelog.releases}
        components={components}
        onChange={next => {
          if (next.version) select('releases')
          update(next)
        }}
        onReset={reset}
      />
      <p role="status" className="m-0 text-body-sm text-ds-subtle">
        {status}
      </p>
      {hasUpcoming ? (
        <ChangelogTabs
          tabs={[
            {
              id: 'releases',
              label: 'Releases',
              count: filtered.releases.length,
            },
            {
              id: 'upcoming',
              label: 'Upcoming',
              count: filtered.upcoming.length,
            },
          ]}
          active={active}
          onSelect={select}
        >
          {panel}
        </ChangelogTabs>
      ) : (
        panel
      )}
    </div>
  )
}
