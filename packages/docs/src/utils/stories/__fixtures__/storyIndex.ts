import type { StoryIndex, StoryIndexEntry } from '@/utils/stories/storyIndex'

const docsEntry = (title: string, tags: string[] = []): StoryIndexEntry => ({
  id: `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}--docs`,
  title,
  type: 'docs',
  tags,
})

export const FIXTURE_INDEX: StoryIndex = {
  entries: Object.fromEntries(
    [
      docsEntry('Components'),
      docsEntry('Components/Dialog', ['category:overlays']),
      docsEntry('Components/Navigation/Tree Nav', ['category:navigation']),
      docsEntry('Components/Popover', ['category:overlays']),
      docsEntry('Components/Progress/Progress Bar'),
      docsEntry('Components/Tooltip', ['category:overlays']),
      docsEntry('Charts/Overview'),
      docsEntry('Charts/Bar'),
      docsEntry('Charts/Line'),
      {
        id: 'components-popover--default',
        title: 'Components/Popover',
        type: 'story' as const,
      },
    ].map(entry => [entry.id, entry])
  ),
}
