'use client'

import React, { useMemo } from 'react'
import { FiArrowRight } from 'react-icons/fi'
import { Button } from '@ui/components/button'
import { Skeleton } from '@ui/components/skeleton'
import type { Changelog } from '@/utils/changelog/changelogData'
import { docIdOf } from '@/utils/stories/docId'
import { docsHref } from '@/utils/stories/docsLinks'
import { docsColumns } from '@/blocks/layout'
import { useReleaseReveal } from '@/blocks/changelog/_hooks/useReleaseReveal'
import { componentChanges } from '@/blocks/changelog/_utils/componentChanges'
import {
  OLDER_RELEASES_STEP,
  RECENT_RELEASES,
  UNRELEASED_ANCHOR,
  visibleCount,
} from '@/blocks/changelog/_utils/componentReleases'
import { withSearchParam } from '@/blocks/changelog/_utils/withSearchParam'
import { sortByType } from '@/blocks/changelog/_utils/sortByType'
import { ChangeList } from '@/blocks/changelog/ChangeList'
import { ComponentRelease } from '@/blocks/changelog/ComponentRelease'
import { VersionIndex } from '@/blocks/changelog/VersionIndex'
import { VersionJump } from '@/blocks/changelog/VersionJump'

const CHANGELOG_PAGE = docIdOf('Changelog')

const SECTION_TITLE = 'm-0 mt-0! text-ds-heading-md font-bold text-ds-default'

export interface ComponentChangelogProps {
  id: string
  changelog: Changelog | null
}

export const ComponentChangelog: React.FC<ComponentChangelogProps> = ({
  id,
  changelog,
}) => {
  const changes = useMemo(
    () => (changelog ? componentChanges(changelog, id) : null),
    [changelog, id]
  )
  const releases = useMemo(() => changes?.releases ?? [], [changes])
  const { olderShown, open, toggle, reveal, showMore } =
    useReleaseReveal(releases)

  if (!changelog || !changes)
    return (
      <div className={docsColumns.row}>
        <div
          className={`${docsColumns.main} sb-unstyled flex flex-col gap-space-md pt-space-lg`}
          aria-busy
        >
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-32 w-full" />
        </div>
        <div aria-hidden className={docsColumns.side} />
      </div>
    )

  const label = changelog.components[id]?.label ?? 'this component'
  const upcoming = changes.upcoming.length
  const empty = upcoming === 0 && releases.length === 0
  const recent = releases.slice(0, RECENT_RELEASES)
  const older = releases.slice(
    RECENT_RELEASES,
    visibleCount(releases.length, olderShown)
  )
  const hidden = releases.length - RECENT_RELEASES - older.length
  const indexed = releases.length > 1

  return (
    <div className={docsColumns.row}>
      <div
        className={`${docsColumns.main} sb-unstyled flex flex-col gap-space-2xl pt-space-lg`}
      >
        {indexed && (
          <VersionJump
            releases={releases}
            upcoming={upcoming}
            onSelect={reveal}
          />
        )}
        {empty && (
          <p className="m-0 text-ds-body-md text-ds-subtle">
            No changes recorded for {label} yet.
          </p>
        )}
        {upcoming > 0 && (
          <section
            id={UNRELEASED_ANCHOR}
            aria-labelledby={`${UNRELEASED_ANCHOR}-title`}
            className="flex scroll-mt-28 flex-col gap-space-sm border-s-2 border-ds-selected ps-space-lg"
          >
            <h2
              id={`${UNRELEASED_ANCHOR}-title`}
              data-flush=""
              tabIndex={-1}
              className={`${SECTION_TITLE} outline-none`}
            >
              Unreleased
            </h2>
            <p className="m-0 text-ds-body-sm text-ds-subtle">
              Merged changes that go out with the next release.
            </p>
            <ChangeList entries={sortByType(changes.upcoming)} expanded />
          </section>
        )}
        {recent.map(release => (
          <ComponentRelease
            key={release.id}
            release={release}
            headingLevel={2}
          />
        ))}
        {older.length > 0 && (
          <section
            aria-labelledby="older-versions"
            className="flex flex-col gap-space-lg"
          >
            <h2 id="older-versions" data-flush="" className={SECTION_TITLE}>
              Older versions
            </h2>
            {older.map(release => (
              <ComponentRelease
                key={release.id}
                release={release}
                headingLevel={3}
                collapsible
                open={open.has(release.id)}
                onToggle={() => toggle(release.id)}
              />
            ))}
            {hidden > 0 && (
              <Button
                variant="outlineSecondary"
                size="sm"
                className="w-fit"
                onClick={showMore}
              >
                Show {Math.min(hidden, OLDER_RELEASES_STEP)} more versions
              </Button>
            )}
          </section>
        )}
        <a
          href={withSearchParam(
            docsHref(CHANGELOG_PAGE, 'docs', './'),
            'component',
            id
          )}
          target="_top"
          className="inline-flex w-fit items-center gap-space-xs rounded-sm text-ds-label-md font-semibold text-ds-link hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-color-ds-focused)"
        >
          View all changes in the changelog
          <FiArrowRight aria-hidden className="size-4" />
        </a>
      </div>
      <div className={docsColumns.side}>
        {indexed && (
          <VersionIndex
            releases={releases}
            upcoming={upcoming}
            onSelect={reveal}
          />
        )}
      </div>
    </div>
  )
}
