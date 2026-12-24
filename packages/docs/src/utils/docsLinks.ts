import type { StoryIndex } from '@/utils/storyIndex'

export type DocsView = 'docs' | 'story'

export const docsHref = (id: string, view: DocsView = 'docs', base = '') =>
  `${base}?path=/${view}/${id}`

export const loadDocsIndex = async (): Promise<StoryIndex | null> => {
  const response = await fetch('./index.json')
  return response.ok ? ((await response.json()) as StoryIndex) : null
}
