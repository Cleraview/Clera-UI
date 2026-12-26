'use client'

import React from 'react'
import { cn } from '@ui/utils/tailwind'
import { useReferencePage } from '@/blocks/doc-footer/_hooks/useReferencePage'
import { OrDivider } from '@/blocks/doc-footer/OrDivider'
import { FooterRow } from '@/blocks/doc-footer/FooterRow'
import { PageLink } from '@/blocks/doc-footer/PageLink'
import { pageNeighbours } from '@/utils/stories/pageNeighbours'

export const DocPageNav: React.FC = () => {
  const page = useReferencePage()
  if (!page) return null
  const { previous, next } = pageNeighbours(page.index, page.title)
  if (!previous && !next) return null
  return (
    <FooterRow className="mt-space-3xl">
      <nav
        aria-label="More pages"
        data-doc-page-nav=""
        className={cn(
          'sb-unstyled',
          'flex flex-col gap-space-sm',
          'sm:grid sm:grid-cols-2 sm:gap-space-lg sm:border-t sm:border-ds-default sm:pt-space-lg'
        )}
      >
        {previous && <PageLink direction="previous" entry={previous} />}
        {previous && next && <OrDivider />}
        {next && <PageLink direction="next" entry={next} />}
      </nav>
    </FooterRow>
  )
}
