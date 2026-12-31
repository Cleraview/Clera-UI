'use client'

import React, { useId, useState } from 'react'
import { Badge } from '@ui/components/badge'
import type { ChangeEntry } from '@/utils/changelog/changelogData'
import { packageLabel } from '@/blocks/changelog/_utils/packageLabel'
import { ChangeTypeMarker } from '@/blocks/changelog/ChangeTypeMarker'
import { Contributors } from '@/blocks/changelog/Contributors'
import { GithubRefs } from '@/blocks/changelog/GithubRefs'
import { MarkdownTree } from '@/blocks/changelog/MarkdownTree'

export interface ChangeItemProps {
  entry: ChangeEntry
  showPackages?: boolean
  expanded?: boolean
}

export const ChangeItem: React.FC<ChangeItemProps> = ({
  entry,
  showPackages,
  expanded,
}) => {
  const [open, setOpen] = useState(false)
  const detailsId = useId()
  const [lead, ...rest] = entry.summary
  const showDetails = expanded || open

  return (
    <li className="flex flex-col gap-space-xs border-b border-ds-default py-space-md last:border-b-0">
      <div className="flex items-start gap-space-sm text-ds-body-md text-ds-default">
        <ChangeTypeMarker type={entry.type} />
        <div className="min-w-0 flex-1 [&>p]:m-0!">
          {lead && <MarkdownTree nodes={[lead]} />}
        </div>
      </div>
      {rest.length > 0 && (
        <div
          id={detailsId}
          hidden={!showDetails}
          className="text-ds-body-md text-ds-subtle"
        >
          <MarkdownTree nodes={rest} />
        </div>
      )}
      <div className="flex flex-wrap items-center gap-space-sm">
        {showPackages &&
          entry.packages.map(name => (
            <Badge key={name} size="xs" variant="secondary">
              {packageLabel(name)}
            </Badge>
          ))}
        <GithubRefs commit={entry.commit} pr={entry.pr} />
        <Contributors contributors={entry.contributors} />
        {rest.length > 0 && !expanded && (
          <button
            type="button"
            aria-expanded={open}
            aria-controls={detailsId}
            onClick={() => setOpen(value => !value)}
            className="cursor-pointer rounded-sm text-ds-label-sm font-semibold text-ds-link hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-color-ds-focused)"
          >
            {open ? 'Hide details' : 'Show details'}
          </button>
        )}
      </div>
    </li>
  )
}
