import type { RelatedInput } from '@/utils/stories/related'
import type { StoryIndex, StoryIndexEntry } from '@/utils/stories/storyIndex'

export const FALLBACK_LIMIT = 3

export interface RelatedPage {
  entry: StoryIndexEntry
  text?: string
}

const docsEntries = (index: StoryIndex) =>
  Object.values(index.entries).filter(entry => entry.type === 'docs')

const categoryOf = (entry: StoryIndexEntry | undefined) =>
  entry?.tags?.find(tag => tag.startsWith('category:'))

const listedPages = (
  entries: StoryIndexEntry[],
  related: RelatedInput[]
): RelatedPage[] =>
  related.flatMap(({ title, text }) => {
    const entry = entries.find(candidate => candidate.title === title)
    return entry ? [{ entry, text }] : []
  })

const sameCategoryPages = (
  entries: StoryIndexEntry[],
  current: StoryIndexEntry | undefined
): RelatedPage[] => {
  const category = categoryOf(current)
  if (!current || !category) return []
  return entries
    .filter(
      entry => entry.title !== current.title && entry.tags?.includes(category)
    )
    .slice(0, FALLBACK_LIMIT)
    .map(entry => ({ entry }))
}

export const relatedPages = (
  index: StoryIndex,
  title: string,
  related: RelatedInput[]
): RelatedPage[] => {
  const entries = docsEntries(index)
  if (related.length > 0) return listedPages(entries, related)
  const current = entries.find(entry => entry.title === title)
  return sameCategoryPages(entries, current)
}

export const missingRelated = (index: StoryIndex, related: RelatedInput[]) => {
  const titles = new Set(docsEntries(index).map(entry => entry.title))
  return related.filter(({ title }) => !titles.has(title))
}
