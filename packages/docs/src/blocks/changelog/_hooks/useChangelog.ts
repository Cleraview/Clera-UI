'use client'

import { useEffect, useState } from 'react'
import {
  initialChangelog,
  type Changelog,
} from '@/utils/changelog/changelogData'
import { sharedChangelog } from '@/blocks/changelog/_utils/sharedChangelog'

export const useChangelog = () => {
  const [changelog, setChangelog] = useState<Changelog | null>(initialChangelog)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    if (changelog) return
    let active = true
    sharedChangelog()
      .then(loaded => {
        if (!active) return
        if (loaded) setChangelog(loaded)
        else setFailed(true)
      })
      .catch(() => {
        if (active) setFailed(true)
      })
    return () => {
      active = false
    }
  }, [changelog])

  return { changelog, failed }
}
