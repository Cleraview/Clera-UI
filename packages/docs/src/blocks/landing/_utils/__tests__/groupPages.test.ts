import { groupPages } from '@/blocks/landing/_utils/groupPages'
import type { LandingPage } from '@/blocks/landing/_utils/landingEntries'

const page = (name: string, category: string): LandingPage => ({
  id: name,
  title: name,
  name,
  href: `#${name}`,
  category,
})

describe('groupPages', () => {
  it('sorts groups by label with more last and pages by name', () => {
    const groups = groupPages([
      page('Toast', 'feedback-and-status'),
      page('Lightbox', 'more'),
      page('Button', 'forms-and-inputs'),
      page('Alert', 'feedback-and-status'),
    ])
    expect(groups.map(group => group.label)).toEqual([
      'Feedback and status',
      'Forms and inputs',
      'More',
    ])
    expect(groups[0].pages.map(item => item.name)).toEqual(['Alert', 'Toast'])
  })

  it('puts planned pages after released ones', () => {
    const groups = groupPages([
      { ...page('Avatar', 'content'), planned: true },
      page('Card', 'content'),
    ])
    expect(groups[0].pages.map(item => item.name)).toEqual(['Card', 'Avatar'])
  })
})
