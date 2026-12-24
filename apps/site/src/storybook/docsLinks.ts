import type { StoryIndex } from '@clera/docs/utils/storyIndex'
import links from '~/content/storybookLinks.generated.json'

const pages: Record<string, { title: string; href: string }> = links

const docsIdOf = (id: string) => id.replace(/--.*$/, '--docs')

export const docsHref = (id: string) => pages[docsIdOf(id)]?.href ?? '/'

export const loadDocsIndex = async (): Promise<StoryIndex> => ({
  entries: Object.fromEntries(
    Object.entries(pages).map(([id, page]) => [
      id,
      { id, title: page.title, type: 'docs' as const },
    ])
  ),
})
