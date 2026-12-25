'use client'

import { useEffect, useState } from 'react'
import { initialDocsIndex, loadDocsIndex } from '@/utils/stories/docsLinks'
import type { StoryIndex } from '@/utils/stories/storyIndex'

export const useDocsIndex = () => {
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

  return { index, failed }
}
