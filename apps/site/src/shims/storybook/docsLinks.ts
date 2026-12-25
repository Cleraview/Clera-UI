import type { StoryIndex } from '@clera/docs/utils/stories/storyIndex'
import links from '~/content/storybookLinks.generated.json'

interface SitePage {
  title: string
  href: string
  tags?: string[]
  description?: string
}

const pages: Record<string, SitePage> = links

const docsIdOf = (id: string) => id.replace(/--.*$/, '--docs')

export const docsHref = (id: string) => pages[docsIdOf(id)]?.href ?? '/'

export const docsIndex: StoryIndex = {
  entries: Object.fromEntries(
    Object.entries(pages).map(([id, page]) => [
      id,
      {
        id,
        title: page.title,
        type: 'docs' as const,
        tags: page.tags,
        description: page.description,
      },
    ])
  ),
}

export const initialDocsIndex = docsIndex

export const loadDocsIndex = async (): Promise<StoryIndex> => docsIndex
