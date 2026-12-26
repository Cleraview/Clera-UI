import { heroPicks } from '@/blocks/landing/_utils/heroPicks'
import type { LandingGroup } from '@/blocks/landing/_utils/groupPages'

const group = (id: string, names: string[]): LandingGroup => ({
  id,
  label: id,
  pages: names.map(name => ({
    id: name,
    title: name,
    name,
    href: `#${name}`,
    category: id,
  })),
})

describe('heroPicks', () => {
  it('takes the first usable page of each group up to the count', () => {
    const picks = heroPicks(
      [
        group('a', ['Plain', 'Button']),
        group('b', ['Toast']),
        group('c', ['Menu']),
      ],
      2,
      name => name !== 'Plain'
    )
    expect(picks.map(page => page.name)).toEqual(['Button', 'Toast'])
  })
})
