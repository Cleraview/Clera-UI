import type { StoryIndex } from '@/utils/stories/storyIndex'
import { landingEntries } from '@/blocks/landing/_utils/landingEntries'

const index: StoryIndex = {
  entries: {
    'charts-overview--docs': {
      id: 'charts-overview--docs',
      title: 'Charts/Overview',
      type: 'docs',
    },
    'charts-bar--docs': {
      id: 'charts-bar--docs',
      title: 'Charts/Bar',
      type: 'docs',
      tags: ['category:comparison', 'status:beta'],
      description: 'To compare values.',
    },
    'charts-bar--basic': {
      id: 'charts-bar--basic',
      title: 'Charts/Bar',
      type: 'story',
    },
    'charts-pie--basic': {
      id: 'charts-pie--basic',
      title: 'Charts/Pie',
      type: 'story',
      tags: ['status:new'],
    },
    'charts-gauge--docs': {
      id: 'charts-gauge--docs',
      title: 'Charts/Gauge',
      type: 'docs',
      tags: ['no-landing'],
    },
    'hooks-layout-use-in-view--docs': {
      id: 'hooks-layout-use-in-view--docs',
      title: 'Hooks/Layout/useInView',
      type: 'docs',
    },
  },
}

describe('landingEntries', () => {
  it('lists one page per title under the group and skips its overview and no-landing pages', () => {
    const pages = landingEntries(index, 'Charts')
    expect(pages.map(page => page.title)).toEqual(['Charts/Bar', 'Charts/Pie'])
    expect(pages[0]).toMatchObject({
      id: 'charts-bar--docs',
      name: 'Bar',
      href: './?path=/docs/charts-bar--docs',
      description: 'To compare values.',
      status: 'beta',
      category: 'comparison',
    })
  })

  it('drops statuses that do not apply before the first release', () => {
    const pie = landingEntries(index, 'Charts')[1]
    expect(pie.status).toBeUndefined()
    expect(pie.category).toBe('more')
  })

  it('falls back to the folder as the category', () => {
    expect(landingEntries(index, 'Hooks')[0]).toMatchObject({
      name: 'useInView',
      category: 'layout',
    })
  })

  it('keeps only pages up to the given depth', () => {
    expect(landingEntries(index, 'Hooks', 1)).toEqual([])
    expect(landingEntries(index, 'Hooks', 2)).toHaveLength(1)
  })
})
