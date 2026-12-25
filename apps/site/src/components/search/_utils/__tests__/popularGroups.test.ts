import type { NavigationMenuItemDef } from '@clera/ui'
import { popularGroups } from '~/components/search/_utils/popularGroups'
import { pathOf } from '~/content/links'

const menu: NavigationMenuItemDef[] = [
  { label: 'Foundations', href: '/foundations/color/' },
  {
    label: 'Components',
    value: 'components',
    footer: { label: 'View all components', href: '/components/' },
    items: [
      { title: 'Button', href: '/components/button/' },
      { title: 'Soon' },
    ],
    groups: [
      {
        title: 'Form',
        items: [
          { title: 'Input', href: '/components/input/' },
          { title: 'Button', href: '/components/button/' },
        ],
      },
    ],
  },
  { label: 'AI', groups: [{ title: 'Chat', items: [{ title: 'Prompt' }] }] },
]

describe('popularGroups', () => {
  it('nests the links of each section under a row for its page', () => {
    expect(popularGroups(menu, 'Popular')).toEqual([
      {
        id: 'popular',
        label: 'Popular',
        results: [
          { id: '/components/', title: 'Components', section: true },
          {
            id: '/components/button/',
            title: 'Button',
            tag: undefined,
            nested: true,
          },
          {
            id: '/components/input/',
            title: 'Input',
            tag: 'Form',
            nested: true,
          },
        ],
      },
    ])
  })

  it('lists links flat when the section has no page', () => {
    const flat: NavigationMenuItemDef[] = [
      { label: 'Guides', items: [{ title: 'Intro', href: '/intro/' }] },
    ]
    expect(popularGroups(flat, 'Popular')[0].results).toEqual([
      { id: '/intro/', title: 'Intro', tag: undefined },
    ])
  })

  it('keeps at most six entries per group', () => {
    const many: NavigationMenuItemDef[] = [
      {
        label: 'Hooks',
        groups: [
          {
            title: 'All',
            items: Array.from({ length: 9 }, (_, index) => ({
              title: `Hook ${index}`,
              href: `/hooks/${index}/`,
            })),
          },
        ],
      },
    ]
    expect(popularGroups(many, 'Popular')[0].results).toHaveLength(6)
  })
})

describe('pathOf', () => {
  it('drops the hash, query and trailing slash', () => {
    expect(pathOf('/components/button/#sizes')).toBe('/components/button')
    expect(pathOf('/components/button?tab=code')).toBe('/components/button')
    expect(pathOf('/')).toBe('/')
  })
})
