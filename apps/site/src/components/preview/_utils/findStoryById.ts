import type { DocsPageValue, ResolvedStory } from '~/utils/storybook/types'

export const findStoryById = (
  page: DocsPageValue,
  storyId: string | null
): ResolvedStory | undefined => {
  if (!storyId) return undefined
  return page.modules
    .flatMap(module => Object.values(module))
    .map(candidate => page.resolveStory(candidate))
    .find(candidate => candidate?.id === storyId)
}
