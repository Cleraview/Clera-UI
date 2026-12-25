import React from 'react'
import { textLink } from '@/blocks/doc-footer/styles'
import { docsHref } from '@/utils/stories/docsLinks'
import type { StoryIndexEntry } from '@/utils/stories/storyIndex'

export interface RelatedLinkProps {
  entry: StoryIndexEntry
  children: React.ReactNode
}

export const RelatedLink: React.FC<RelatedLinkProps> = ({
  entry,
  children,
}) => (
  <a href={docsHref(entry.id, 'docs', './')} target="_top" className={textLink}>
    {children}
  </a>
)
