'use client'

import { useCallback, useEffect, useState } from 'react'
import type { Release } from '@/utils/changelog/changelogData'
import {
  OLDER_RELEASES_STEP,
  UNRELEASED_ANCHOR,
  olderShownFor,
} from '@/blocks/changelog/_utils/componentReleases'
import { releaseAnchor } from '@/blocks/changelog/_utils/releaseAnchor'

export const useReleaseReveal = (releases: Release[]) => {
  const [olderShown, setOlderShown] = useState(OLDER_RELEASES_STEP)
  const [open, setOpen] = useState<ReadonlySet<string>>(() => new Set())
  const [target, setTarget] = useState<string | null>(null)

  useEffect(() => {
    if (!target) return
    const frame = requestAnimationFrame(() => {
      const heading = document.getElementById(`${target}-title`)
      document.getElementById(target)?.scrollIntoView({ block: 'start' })
      heading?.focus({ preventScroll: true })
      setTarget(null)
    })
    return () => cancelAnimationFrame(frame)
  }, [target])

  const toggle = useCallback((id: string) => {
    setOpen(previous => {
      const next = new Set(previous)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }, [])

  const reveal = useCallback(
    (id: string | null) => {
      if (!id) return setTarget(UNRELEASED_ANCHOR)
      const index = releases.findIndex(release => release.id === id)
      if (index < 0) return
      setOlderShown(shown => olderShownFor(index, shown))
      setOpen(previous => new Set(previous).add(id))
      setTarget(releaseAnchor(id))
    },
    [releases]
  )

  const showMore = useCallback(
    () => setOlderShown(shown => shown + OLDER_RELEASES_STEP),
    []
  )

  return { olderShown, open, toggle, reveal, showMore }
}
