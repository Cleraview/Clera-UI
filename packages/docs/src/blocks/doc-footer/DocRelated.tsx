'use client'

import React from 'react'
import { ExternalLink } from '@/blocks/changelog/ExternalLink'
import { useReferencePage } from '@/blocks/doc-footer/_hooks/useReferencePage'
import { FooterRow } from '@/blocks/doc-footer/FooterRow'
import { RelatedPages } from '@/blocks/doc-footer/RelatedPages'
import { newIssueUrl } from '@/utils/github/newIssueUrl'
import { pageName } from '@/utils/stories/pageName'
import { relatedPages } from '@/utils/stories/relatedPages'

export const DocRelated: React.FC = () => {
  const page = useReferencePage()
  if (!page) return null
  const name = pageName(page.title)
  const pages = relatedPages(page.index, page.title, page.related)
  return (
    <FooterRow className="mt-space-3xl">
      <div data-doc-related="">
        {pages.length > 0 && <RelatedPages pages={pages} />}
        <p className="mt-space-2xl! mb-0! text-ds-subtle">
          Found a problem with {name}?{' '}
          <ExternalLink
            href={newIssueUrl(`[${name}] `)}
            label="Report an issue on GitHub"
            className="underline"
          >
            Report an issue on GitHub
          </ExternalLink>
        </p>
      </div>
    </FooterRow>
  )
}
