import type { StoryIndex } from '@/utils/stories/storyIndex'

export type DocsView = 'docs' | 'story'

export const docsHref = (id: string, view: DocsView = 'docs', base = '') =>
  `${base}?path=/${view}/${id}`

export const initialDocsIndex: StoryIndex | null = null

const readJson = async <T>(url: string): Promise<T | null> => {
  const response = await fetch(url, { cache: 'no-store' })
  return response.ok ? ((await response.json()) as T) : null
}

export const loadDocsIndex = async (): Promise<StoryIndex | null> => {
  const [index, descriptions] = await Promise.all([
    readJson<StoryIndex>('./index.json'),
    readJson<Record<string, string>>('./landing.json').catch(() => null),
  ])
  if (!index || !descriptions) return index
  return {
    entries: Object.fromEntries(
      Object.entries(index.entries).map(([id, entry]) => [
        id,
        { ...entry, description: descriptions[entry.title] },
      ])
    ),
  }
}
