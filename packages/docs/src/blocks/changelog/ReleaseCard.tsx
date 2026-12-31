'use client'

import React, { useId, useState } from 'react'
import { FiChevronDown } from 'react-icons/fi'
import { Badge } from '@ui/components/badge'
import { cn } from '@ui/utils/tailwind'
import type { ComponentPage, Release } from '@/utils/changelog/changelogData'
import { formatDate } from '@/blocks/changelog/_utils/formatDate'
import { compareUrl } from '@/blocks/changelog/_utils/githubUrls'
import { changeCounts } from '@/blocks/changelog/_utils/changeCounts'
import { packageLabel } from '@/blocks/changelog/_utils/packageLabel'
import { releaseAnchor } from '@/blocks/changelog/_utils/releaseAnchor'
import { ReleaseChanges } from '@/blocks/changelog/ReleaseChanges'
import { ExternalLink } from '@/blocks/changelog/ExternalLink'

export interface ReleaseCardProps {
  release: Release
  pages: Record<string, ComponentPage>
  defaultOpen?: boolean
  forceOpen?: boolean
}

export const ReleaseCard: React.FC<ReleaseCardProps> = ({
  release,
  pages,
  defaultOpen = false,
  forceOpen = false,
}) => {
  const [open, setOpen] = useState(defaultOpen)
  const bodyId = useId()
  const anchor = releaseAnchor(release.id)
  const expanded = forceOpen || open
  const label = packageLabel(release.package)
  const summary = changeCounts(release.entries)

  return (
    <article
      id={anchor}
      aria-labelledby={`${anchor}-title`}
      className="scroll-mt-28 rounded-2xl border border-ds-default bg-ds-elevation-surface"
    >
      <header className="flex flex-wrap items-center gap-x-space-md gap-y-space-xs p-space-lg">
        <h3
          id={`${anchor}-title`}
          className="m-0 flex items-center gap-space-sm text-ds-heading-sm font-semibold text-ds-default"
        >
          <span className="sr-only">{label} </span>
          <span className="font-(family-name:--font-code)">
            {release.version}
          </span>
          <Badge aria-hidden size="xs" variant="secondary">
            {label}
          </Badge>
        </h3>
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
          {!forceOpen && (
            <button
              type="button"
              aria-expanded={expanded}
              aria-controls={bodyId}
              onClick={() => setOpen(value => !value)}
              className="inline-flex cursor-pointer items-center gap-1 rounded-md px-space-xs py-1 text-ds-label-sm font-semibold text-ds-default hover:bg-ds-neutral-subtle-hovered focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-color-ds-focused)"
            >
              {expanded ? 'Hide changes' : 'Show changes'}
              <span className="sr-only">
                {' '}
                for {label} {release.version}
              </span>
              <FiChevronDown
                aria-hidden
                className={cn(
                  'size-4 transition-transform motion-reduce:transition-none',
                  expanded && 'rotate-180'
                )}
              />
            </button>
          )}
        </span>
        {!expanded && (
          <p className="m-0 basis-full text-ds-body-sm text-ds-subtle">
            {summary}
          </p>
        )}
      </header>
      <div
        id={bodyId}
        hidden={!expanded}
        className="border-t border-ds-default px-space-lg pt-space-md pb-space-sm"
      >
        <ReleaseChanges
          entries={release.entries}
          pages={pages}
          headingLevel={4}
          expanded={forceOpen}
        />
      </div>
    </article>
  )
}
