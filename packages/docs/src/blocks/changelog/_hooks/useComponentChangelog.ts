'use client'

import { useDocPageId } from '@/blocks/_hooks/useDocPageId'
import { useChangelog } from '@/blocks/changelog/_hooks/useChangelog'

export const useComponentChangelog = () => {
  const id = useDocPageId()
  const { changelog } = useChangelog()
  const known = Boolean(id && changelog?.components[id])
  return { id: known ? id : undefined, changelog }
}
