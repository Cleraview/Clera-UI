'use client'

import React, { useId } from 'react'
import { FiChevronDown } from 'react-icons/fi'
import { Badge } from '@ui/components/badge'
import { cn } from '@ui/utils/tailwind'
import type { Release } from '@/utils/changelog/changelogData'
import { changeCounts } from '@/blocks/changelog/_utils/changeCounts'
import { formatDate } from '@/blocks/changelog/_utils/formatDate'
import { compareUrl } from '@/blocks/changelog/_utils/githubUrls'
import { hasBreaking } from '@/blocks/changelog/_utils/hasBreaking'
import { packageLabel } from '@/blocks/changelog/_utils/packageLabel'
import { releaseAnchor } from '@/blocks/changelog/_utils/releaseAnchor'
import { sortByType } from '@/blocks/changelog/_utils/sortByType'
import { ChangeList } from '@/blocks/changelog/ChangeList'
import { ExternalLink } from '@/blocks/changelog/ExternalLink'

export interface ComponentReleaseProps {
  release: Release
  headingLevel: 2 | 3
  collapsible?: boolean
  open?: boolean
  onToggle?: () => void
}

export const ComponentRelease: React.FC<ComponentReleaseProps> = ({
  release,
  headingLevel,
  collapsible = false,
  open = false,
  onToggle,
}) => {
  const bodyId = useId()
  const anchor = releaseAnchor(release.id)
  const label = packageLabel(release.package)
  const expanded = !collapsible || open
  const Heading = `h${headingLevel}` as const

  return (
    <section
      id={anchor}
      aria-labelledby={`${anchor}-title`}
      className={cn(
        'flex scroll-mt-28 flex-col gap-space-sm border-s-2 border-ds-default ps-space-lg',
        collapsible && 'gap-space-xs'
      )}
    >
      <header className="flex flex-wrap items-center gap-x-space-md gap-y-space-xs">
        <Heading
          id={`${anchor}-title`}
          data-flush=""
          tabIndex={-1}
          className={cn(
            'm-0 mt-0! font-bold text-ds-default outline-none',
            collapsible ? 'text-ds-heading-sm' : 'text-ds-heading-md'
          )}
        >
          <span className="sr-only">{label} </span>
          <span className="font-(family-name:--font-code)">
            {release.version}
          </span>
        </Heading>
        {hasBreaking(release) && (
          <Badge size="xs" variant="warning">
            Breaking
          </Badge>
        )}
        {release.date && (
          <time
            dateTime={release.date}
            className="text-ds-body-sm text-ds-subtle"
          >
            {formatDate(release.date)}
          </time>
        )}
        <span className="ms-auto flex items-center gap-space-md">
          {release.previous && (
            <ExternalLink
              href={compareUrl(
                release.package,
                release.previous,
                release.version
              )}
              label={`View diff between ${label} ${release.previous} and ${release.version} on GitHub`}
              className="text-ds-label-sm font-semibold"
            >
              View diff
            </ExternalLink>
          )}
          {collapsible && (
            <button
              type="button"
              aria-expanded={open}
              aria-controls={bodyId}
              onClick={onToggle}
              className="inline-flex cursor-pointer items-center gap-1 rounded-md px-space-xs py-1 text-ds-label-sm font-semibold text-ds-default hover:bg-ds-neutral-subtle-hovered focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-color-ds-focused)"
            >
              {open ? 'Hide changes' : 'Show changes'}
              <span className="sr-only">
                {' '}
                for {label} {release.version}
              </span>
              <FiChevronDown
                aria-hidden
                className={cn(
                  'size-4 transition-transform motion-reduce:transition-none',
                  open && 'rotate-180'
                )}
              />
            </button>
          )}
        </span>
        {!expanded && (
          <p className="m-0 basis-full text-ds-body-sm text-ds-subtle">
            {changeCounts(release.entries)}
          </p>
        )}
      </header>
      <div id={bodyId} hidden={!expanded}>
        <ChangeList entries={sortByType(release.entries)} expanded />
      </div>
    </section>
  )
}
