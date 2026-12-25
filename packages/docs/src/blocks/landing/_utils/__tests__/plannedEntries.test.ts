import type { PlannedPage } from '@/config/plannedPages'
import type { LandingPage } from '@/blocks/landing/_utils/landingEntries'
import { plannedEntries } from '@/blocks/landing/_utils/plannedEntries'

const planned: PlannedPage[] = [
  {
    group: 'Components',
    name: 'Grid',
    category: 'layout',
    description: 'A grid.',
  },
  {
    group: 'Components',
    name: 'Button',
    category: 'forms',
    description: 'Old.',
  },
  { group: 'Charts', name: 'Gauge', category: 'more', description: 'A gauge.' },
]

const released: LandingPage[] = [
  {
    id: 'button',
    title: 'Components/Button',
    name: 'Button',
    href: '#',
    category: 'forms',
  },
]

describe('plannedEntries', () => {
  it('lists planned pages of the group without a link', () => {
    expect(plannedEntries(planned, 'Components', released)).toEqual([
      {
        id: 'planned-grid',
        title: 'Components/Grid',
        name: 'Grid',
        description: 'A grid.',
        category: 'layout',
        planned: true,
      },
    ])
  })

  it('drops a planned page once a real page with its name ships', () => {
    const names = plannedEntries(planned, 'Components', released).map(
      page => page.name
    )
    expect(names).not.toContain('Button')
  })
})
