import { createElement } from 'react'
import { FiFileText, FiHash } from 'react-icons/fi'
import type { SearchDialogGroup, SearchDialogResult } from '@clera/ui'
import type { SearchGroup, SearchHit } from '~/utils/search/searchEngine'

export interface SearchTarget {
  href: string
  terms: string[]
}

const pageIcon = createElement(FiFileText, { 'aria-hidden': true })
const sectionIcon = createElement(FiHash, { 'aria-hidden': true })

const pageHref = (href: string) => href.split('#')[0]

const byPage = (hits: SearchHit[]) => {
  const pages = new Map<string, SearchHit[]>()
  for (const hit of hits) {
    const key = pageHref(hit.href)
    pages.set(key, [...(pages.get(key) ?? []), hit])
  }
  return [...pages.entries()]
}

const pageRow = (hit: SearchHit): SearchDialogResult => ({
  id: hit.id,
  title: hit.page,
  titleMatches: hit.pageMatches,
  excerpt: hit.excerpt || undefined,
  excerptMatches: hit.excerptMatches,
  icon: pageIcon,
})

const sectionRow = (hit: SearchHit): SearchDialogResult => ({
  id: hit.id,
  title: hit.heading!,
  titleMatches: hit.headingMatches,
  excerpt: hit.excerpt || undefined,
  excerptMatches: hit.excerptMatches,
  icon: sectionIcon,
  nested: true,
})

export const toDialogGroups = (groups: SearchGroup[]) => {
  const targets = new Map<string, SearchTarget>()
  const dialogGroups: SearchDialogGroup[] = groups.map(
    ({ group, hits, total }) => ({
      id: group,
      label: group,
      total,
      results: byPage(hits).flatMap(([href, pageHits]) => {
        const page = pageHits.find(hit => !hit.heading)
        const sections = pageHits.filter(hit => hit.heading)
        for (const hit of pageHits)
          targets.set(hit.id, { href: hit.href, terms: hit.terms })
        if (!sections.length) return page ? [pageRow(page)] : []
        const parentId = page?.id ?? `page:${href}`
        if (!page) targets.set(parentId, { href, terms: sections[0].terms })
        const parent: SearchDialogResult = page
          ? pageRow(page)
          : {
              id: parentId,
              title: sections[0].page,
              titleMatches: sections[0].pageMatches,
              icon: pageIcon,
            }
        return [parent, ...sections.map(sectionRow)]
      }),
    })
  )
  return { groups: dialogGroups, targets }
}
