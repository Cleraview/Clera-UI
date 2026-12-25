import { docsHref } from '@/utils/stories/docsLinks'
import type { StoryIndex } from '@/utils/stories/storyIndex'
import { OTHER_CATEGORY } from '@/blocks/landing/_utils/categoryLabel'
import {
  type LandingPage,
  overviewTitles,
} from '@/blocks/landing/_utils/landingEntries'

export const landingOverviews = (index: StoryIndex): LandingPage[] => {
  const docs = Object.values(index.entries).filter(
    entry => entry.type === 'docs'
  )
  const byTitle = new Map(docs.map(entry => [entry.title, entry]))
  const groups = [
    ...new Set(
      docs
        .filter(entry => entry.title.includes('/'))
        .map(entry => entry.title.split('/')[0])
    ),
  ]
  return groups
    .flatMap(group => {
      const entry = [...overviewTitles(group)]
        .map(title => byTitle.get(title))
        .find(found => found !== undefined)
      if (!entry) return []
      return [
        {
          id: entry.id,
          title: entry.title,
          name: group,
          href: docsHref(entry.id, entry.type, './'),
          description: entry.description || undefined,
          category: OTHER_CATEGORY,
        },
      ]
    })
    .sort((left, right) => left.name.localeCompare(right.name))
}
