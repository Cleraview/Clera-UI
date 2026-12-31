'use client'

import React, { useId, useState } from 'react'
import { FiChevronRight } from 'react-icons/fi'
import { Badge } from '@ui/components/badge'
import { cn } from '@ui/utils/tailwind'
import type { Release } from '@/utils/changelog/changelogData'
import { hasBreaking } from '@/blocks/changelog/_utils/hasBreaking'
import { majorGroups } from '@/blocks/changelog/_utils/majorGroups'

export interface VersionIndexProps {
  releases: Release[]
  upcoming: number
  onSelect: (id: string | null) => void
}

const ITEM =
  'flex w-full cursor-pointer items-center gap-space-xs rounded-sm py-1 text-start text-ds-body-sm text-ds-subtle hover:text-ds-default focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-color-ds-focused)'

const Group: React.FC<{
  label: string
  releases: Release[]
  defaultOpen: boolean
  onSelect: (id: string) => void
}> = ({ label, releases, defaultOpen, onSelect }) => {
  const [open, setOpen] = useState(defaultOpen)
  const listId = useId()
  return (
    <li>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen(value => !value)}
        className={cn(ITEM, 'font-semibold text-ds-default')}
      >
        <FiChevronRight
          aria-hidden
          className={cn(
            'size-3.5 transition-transform motion-reduce:transition-none',
            open && 'rotate-90'
          )}
        />
        {label}
        <span className="font-normal text-ds-subtlest">{releases.length}</span>
      </button>
      <ul id={listId} hidden={!open} className="m-0 list-none ps-space-md">
        {releases.map(release => (
          <li key={release.id}>
            <button
              type="button"
              onClick={() => onSelect(release.id)}
              className={ITEM}
            >
              <span className="font-(family-name:--font-code)">
                {release.version}
              </span>
              {hasBreaking(release) && (
                <Badge size="xs" variant="warning">
                  Breaking
                </Badge>
              )}
            </button>
          </li>
        ))}
      </ul>
    </li>
  )
}

export const VersionIndex: React.FC<VersionIndexProps> = ({
  releases,
  upcoming,
  onSelect,
}) => {
  const groups = majorGroups(releases)
  if (groups.length === 0) return null
  return (
    <nav
      aria-label="Versions"
      className="sb-unstyled sticky top-10 max-h-[calc(100vh-5rem)] overflow-y-auto pt-space-lg"
    >
      <p className="m-0 mb-space-sm font-(family-name:--font-code) text-ds-label-md font-semibold text-ds-default">
        Versions
      </p>
      <ul className="m-0 list-none p-0">
        {upcoming > 0 && (
          <li>
            <button
              type="button"
              onClick={() => onSelect(null)}
              className={ITEM}
            >
              Unreleased
              <span className="text-ds-subtlest">{upcoming}</span>
            </button>
          </li>
        )}
        {groups.map((group, index) => (
          <Group
            key={group.key}
            label={group.key}
            releases={group.releases}
            defaultOpen={index === 0}
            onSelect={onSelect}
          />
        ))}
      </ul>
    </nav>
  )
}
