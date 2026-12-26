import type { StoryIndex } from '@/utils/stories/storyIndex'
import { landingOverviews } from '@/blocks/landing/_utils/landingOverviews'

const entry = (id: string, title: string, description?: string) => ({
  id,
  title,
  type: 'docs' as const,
  description,
})

const index: StoryIndex = {
  entries: {
    a: entry('components--docs', 'Components', 'Every component.'),
    b: entry('components-button--docs', 'Components/Button'),
    c: entry('charts-overview--docs', 'Charts/Overview', 'Every chart.'),
    d: entry('charts-bar--docs', 'Charts/Bar'),
    e: entry('hooks-index--docs', 'Hooks Index'),
    f: entry('hooks-layout-use-in-view--docs', 'Hooks/Layout/useInView'),
    g: entry('guides-notices--docs', 'Guides/Notices'),
    h: entry('getting-started--docs', 'Getting Started'),
  },
}

describe('landingOverviews', () => {
  it('lists the landing page of every group that has one', () => {
    expect(
      landingOverviews(index).map(({ name, href, description }) => ({
        name,
        href,
        description,
      }))
    ).toEqual([
      {
        name: 'Charts',
        href: './?path=/docs/charts-overview--docs',
        description: 'Every chart.',
      },
      {
        name: 'Components',
        href: './?path=/docs/components--docs',
        description: 'Every component.',
      },
      {
        name: 'Hooks',
        href: './?path=/docs/hooks-index--docs',
        description: undefined,
      },
    ])
  })
})
