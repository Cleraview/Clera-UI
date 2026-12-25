import React from 'react'
import { RelatedLink } from '@/blocks/doc-footer/RelatedLink'
import { pageName } from '@/utils/stories/pageName'
import type { RelatedPage } from '@/utils/stories/relatedPages'
import { splitRelatedSentence } from '@/utils/stories/relatedSentence'

export interface RelatedPagesProps {
  pages: RelatedPage[]
}

const RelatedSentenceLine: React.FC<{ page: RelatedPage }> = ({ page }) => {
  const sentence = page.text && splitRelatedSentence(page.text)
  if (!sentence) return null
  return (
    <p>
      {sentence.before}
      <RelatedLink entry={page.entry}>{sentence.label}</RelatedLink>
      {sentence.after}
    </p>
  )
}

const SeeAlso: React.FC<{ pages: RelatedPage[] }> = ({ pages }) => (
  <p>
    See also{' '}
    {pages.map((page, index) => (
      <React.Fragment key={page.entry.id}>
        {index > 0 && ', '}
        <RelatedLink entry={page.entry}>
          {pageName(page.entry.title)}
        </RelatedLink>
      </React.Fragment>
    ))}
    .
  </p>
)

export const RelatedPages: React.FC<RelatedPagesProps> = ({ pages }) => {
  const sentences = pages.filter(page => page.text)
  const bare = pages.filter(page => !page.text)
  return (
    <section aria-labelledby="related">
      <h2 id="related">Related</h2>
      {sentences.map(page => (
        <RelatedSentenceLine key={page.entry.id} page={page} />
      ))}
      {bare.length > 0 && <SeeAlso pages={bare} />}
    </section>
  )
}
