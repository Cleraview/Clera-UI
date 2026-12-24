'use client'

import { useMemo } from 'react'
import { PLANNED_PAGES } from '@/config/plannedPages'
import { groupPages } from '@/blocks/landing/_utils/groupPages'
import { landingEntries } from '@/blocks/landing/_utils/landingEntries'
import { plannedEntries } from '@/blocks/landing/_utils/plannedEntries'
import { useDocsIndex } from '@/blocks/landing/_hooks/useDocsIndex'

export const useLandingPages = (group: string, depth?: number) => {
  const { index, failed } = useDocsIndex()

  const groups = useMemo(() => {
    if (!index) return null
    const released = landingEntries(index, group, depth)
    return groupPages([
      ...released,
      ...plannedEntries(PLANNED_PAGES, group, released),
    ])
  }, [index, group, depth])

  return { groups, failed }
}
