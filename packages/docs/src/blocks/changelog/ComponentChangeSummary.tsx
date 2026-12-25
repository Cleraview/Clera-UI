'use client'

import React, { useMemo } from 'react'
import { FiClock } from 'react-icons/fi'
import type { Changelog } from '@/utils/changelog/changelogData'
import { componentChanges } from '@/blocks/changelog/_utils/componentChanges'
import { formatDate } from '@/blocks/changelog/_utils/formatDate'
import { lastChange } from '@/blocks/changelog/_utils/lastChange'

export interface ComponentChangeSummaryProps {
  id: string
  changelog: Changelog
  onOpen: () => void
}

const describe = (change: NonNullable<ReturnType<typeof lastChange>>) => {
  if (change.kind === 'upcoming')
    return `${change.count} unreleased ${change.count === 1 ? 'change' : 'changes'}`
  const { version, date } = change.release
  return date
    ? `Last changed in ${version} on ${formatDate(date)}`
    : `Last changed in ${version}`
}

export const ComponentChangeSummary: React.FC<ComponentChangeSummaryProps> = ({
  id,
  changelog,
  onOpen,
}) => {
  const change = useMemo(
    () => lastChange(componentChanges(changelog, id)),
    [changelog, id]
  )
  if (!change) return null
  return (
    <button
      type="button"
      onClick={onOpen}
      className="sb-unstyled mt-space-md inline-flex cursor-pointer items-center gap-space-xs rounded-sm text-label-md font-medium text-ds-subtle hover:text-ds-default hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-color-ds-focused)"
    >
      <FiClock aria-hidden className="size-4" />
      {describe(change)}
      <span className="sr-only">, open the changelog tab</span>
    </button>
  )
}
