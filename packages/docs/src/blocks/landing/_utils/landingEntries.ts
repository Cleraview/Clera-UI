import { docsHref } from '@/utils/stories/docsLinks'
import type { DocStatus } from '@/utils/notices/status'
import type { StoryIndex, StoryIndexEntry } from '@/utils/stories/storyIndex'
import { OTHER_CATEGORY } from '@/blocks/landing/_utils/categoryLabel'
import { categorySlug } from '@/blocks/landing/_utils/categorySlug'
import { landingStatus } from '@/blocks/landing/_utils/landingStatus'

export interface LandingPage {
  id: string
  title: string
  name: string
  href?: string
  planned?: boolean
  description?: string
  status?: DocStatus
  category: string
}

const CATEGORY_TAG = 'category:'
export const HIDDEN_TAG = 'no-landing'

export const overviewTitles = (group: string) =>
  new Set([group, `${group} Index`, `${group}/Overview`])

const categoryOf = (entry: StoryIndexEntry, group: string) => {
  const tag = entry.tags?.find(value => value.startsWith(CATEGORY_TAG))
  if (tag) return tag.slice(CATEGORY_TAG.length)
  const parts = entry.title.slice(group.length + 1).split('/')
  return parts.length > 1 ? categorySlug(parts[0]) : OTHER_CATEGORY
}

const preferDocs = (entries: StoryIndexEntry[]) => {
  const byTitle = new Map<string, StoryIndexEntry>()
  for (const entry of entries) {
    const current = byTitle.get(entry.title)
    if (!current || (entry.type === 'docs' && current.type !== 'docs'))
      byTitle.set(entry.title, entry)
  }
  return [...byTitle.values()]
}

const depthOf = (title: string, group: string) =>
  title.slice(group.length + 1).split('/').length

export const landingEntries = (
  index: StoryIndex,
  group: string,
  depth = Infinity
): LandingPage[] => {
  const skip = overviewTitles(group)
  const entries = Object.values(index.entries).filter(
    entry =>
      entry.title.startsWith(`${group}/`) &&
      !skip.has(entry.title) &&
      depthOf(entry.title, group) <= depth &&
      !entry.tags?.includes(HIDDEN_TAG)
  )
  return preferDocs(entries).map(entry => ({
    id: entry.id,
    title: entry.title,
    name: entry.title.split('/').pop() ?? entry.title,
    href: docsHref(entry.id, entry.type, './'),
    description: entry.description || undefined,
    status: landingStatus(entry.tags),
    category: categoryOf(entry, group),
  }))
}
