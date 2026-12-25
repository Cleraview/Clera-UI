'use client'

import { useDocsIndex } from '@/blocks/landing/_hooks/useDocsIndex'
import { useDocPage } from '@/contexts/doc-page/DocPageContext'
import { isReferenceTitle } from '@/utils/stories/pageNeighbours'

export const useReferencePage = () => {
  const { title, related } = useDocPage()
  const { index } = useDocsIndex()
  if (!title || !index || !isReferenceTitle(title)) return null
  return { title, related, index }
}
