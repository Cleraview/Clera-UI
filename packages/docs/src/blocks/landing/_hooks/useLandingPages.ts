'use client'

import { useEffect, useMemo, useState } from 'react'
import { initialDocsIndex, loadDocsIndex } from '@/utils/docsLinks'
import type { StoryIndex } from '@/utils/storyIndex'
import { PLANNED_PAGES } from '@/config/plannedPages'
import { groupPages } from '../_utils/groupPages'
import { landingEntries } from '../_utils/landingEntries'
import { plannedEntries } from '../_utils/plannedEntries'

export const useLandingPages = (group: string) => {
  const [index, setIndex] = useState<StoryIndex | null>(initialDocsIndex)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    if (index) return
    let active = true
    loadDocsIndex()
      .then(loaded => {
        if (!active) return
        if (loaded) setIndex(loaded)
        else setFailed(true)
      })
      .catch(() => {
        if (active) setFailed(true)
      })
    return () => {
      active = false
    }
  }, [index])

  const groups = useMemo(() => {
    if (!index) return null
    const released = landingEntries(index, group)
    return groupPages([
      ...released,
      ...plannedEntries(PLANNED_PAGES, group, released),
    ])
  }, [index, group])

  return { groups, failed }
}
