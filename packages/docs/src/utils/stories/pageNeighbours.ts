import type { StoryIndex, StoryIndexEntry } from '@/utils/stories/storyIndex'

export const FOOTER_SECTIONS = ['Components', 'Charts', 'Hooks']

export interface PageNeighbours {
  previous?: StoryIndexEntry
  next?: StoryIndexEntry
}

export const sectionOf = (title: string) => title.split('/')[0]

export const isReferenceTitle = (title: string) =>
  title.includes('/') &&
  !title.endsWith('/Overview') &&
  FOOTER_SECTIONS.includes(sectionOf(title))

const isReferencePage = (entry: StoryIndexEntry) =>
  entry.type === 'docs' && isReferenceTitle(entry.title)

export const sectionPages = (index: StoryIndex, section: string) =>
  Object.values(index.entries).filter(
    entry => isReferencePage(entry) && sectionOf(entry.title) === section
  )

export const pageNeighbours = (
  index: StoryIndex,
  title: string
): PageNeighbours => {
  const pages = sectionPages(index, sectionOf(title))
  const position = pages.findIndex(entry => entry.title === title)
  if (position === -1) return {}
  return { previous: pages[position - 1], next: pages[position + 1] }
}
