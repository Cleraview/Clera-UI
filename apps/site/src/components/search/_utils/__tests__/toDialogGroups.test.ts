import { toDialogGroups } from '~/components/search/_utils/toDialogGroups'
import type { SearchHit } from '~/utils/search/searchEngine'

const hit = (overrides: Partial<SearchHit>): SearchHit => ({
  id: 'id',
  group: 'Components',
  page: 'Button',
  href: '/components/button/',
  excerpt: '',
  excerptMatches: [],
  pageMatches: [[0, 6]],
  headingMatches: [],
  terms: ['button'],
  score: 1,
  ...overrides,
})

const shape = (hits: SearchHit[]) =>
  toDialogGroups([{ group: 'Components', hits, total: hits.length }])

describe('toDialogGroups', () => {
  it('nests sections under their page row', () => {
    const { groups } = shape([
      hit({ id: 'button' }),
      hit({
        id: 'button#sizes',
        heading: 'Sizes',
        href: '/components/button/#sizes',
      }),
      hit({
        id: 'button#icons',
        heading: 'Icons',
        href: '/components/button/#icons',
      }),
      hit({ id: 'badge', page: 'Badge', href: '/components/badge/' }),
    ])
    expect(
      groups[0].results.map(result => [
        result.id,
        result.title,
        Boolean(result.nested),
      ])
    ).toEqual([
      ['button', 'Button', false],
      ['button#sizes', 'Sizes', true],
      ['button#icons', 'Icons', true],
      ['badge', 'Badge', false],
    ])
  })

  it('adds a page row when only sections matched', () => {
    const { groups, targets } = shape([
      hit({
        id: 'button#sizes',
        heading: 'Sizes',
        href: '/components/button/#sizes',
        terms: ['size'],
      }),
    ])
    expect(groups[0].results.map(result => result.id)).toEqual([
      'page:/components/button/',
      'button#sizes',
    ])
    expect(targets.get('page:/components/button/')).toEqual({
      href: '/components/button/',
      terms: ['size'],
    })
    expect(targets.get('button#sizes')?.href).toBe('/components/button/#sizes')
  })
})
