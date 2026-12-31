'use client'

import React, { useMemo } from 'react'
import { FiClock } from 'react-icons/fi'
import type { Changelog } from '@/utils/changelog/changelogData'
import { componentChanges } from '@/blocks/changelog/_utils/componentChanges'

import { lastChange } from '@/blocks/changelog/_utils/lastChange'
import { describe } from '@/blocks/changelog/_utils/describeChange'

export interface ComponentChangeSummaryProps {
  id: string
  changelog: Changelog
  onOpen: () => void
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
      className="sb-unstyled mt-space-md inline-flex cursor-pointer items-center gap-space-xs rounded-sm text-ds-label-md font-medium text-ds-subtle hover:text-ds-default hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-color-ds-focused)"
    >
      <FiClock aria-hidden className="size-4" />
      {describe(change)}
      <span className="sr-only">, open the changelog tab</span>
    </button>
  )
}
