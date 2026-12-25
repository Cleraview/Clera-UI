import {
  buildExcerpt,
  createEngine,
  matchRanges,
  queryTerms,
  type ContentIndex,
  type TitlesIndex,
} from '~/utils/search/searchEngine'

const titles: TitlesIndex = {
  groups: ['Components', 'Hooks', 'Charts', 'Foundations', 'Tokens', 'Guides'],
  docs: [
    {
      id: 'components/button',
      g: 0,
      p: 'Button',
      u: '/components/button/',
      k: 'variant size iconPosition',
    },
    {
      id: 'components/button#sizes',
      g: 0,
      p: 'Button',
      h: 'Sizes',
      u: '/components/button/#sizes',
    },
    {
      id: 'components/badge#sizes',
      g: 0,
      p: 'Badge',
      h: 'Sizes',
      u: '/components/badge/#sizes',
    },
    {
      id: 'hooks/layout/use-media-query',
      g: 1,
      p: 'useMediaQuery',
      u: '/hooks/layout/use-media-query/',
    },
    {
      id: 'foundations/sizing/control-sizes',
      g: 3,
      p: 'Control Sizes',
      u: '/foundations/sizing/control-sizes/',
    },
  ],
}

const content: ContentIndex = {
  docs: [
    {
      id: 'components/button#sizes',
      t: 'Set the button size with xs, sm, md, lg or xl to match the surrounding controls.',
    },
    {
      id: 'components/badge#sizes',
      t: 'Each size has a fixed height so it never stretches with the text around it.',
    },
    {
      id: 'foundations/sizing/control-sizes',
      t: 'The shared size scale for button, input and select keeps controls aligned.',
    },
  ],
}

const engineWith = (withContent = true) => {
  const engine = createEngine()
  engine.loadTitles(titles)
  if (withContent) engine.loadContent(content)
  return engine
}

describe('search engine', () => {
  it('returns nothing for empty queries or stop words only', () => {
    const engine = engineWith()
    expect(engine.search('')).toEqual([])
    expect(engine.search('   ')).toEqual([])
    expect(engine.search('the and of')).toEqual([])
  })

  it('returns nothing before the titles index loads', () => {
    expect(createEngine().search('button')).toEqual([])
  })

  it('finds pages by title prefix with only the titles index', () => {
    const [group] = engineWith(false).search('butt')
    expect(group.group).toBe('Components')
    expect(group.hits[0].page).toBe('Button')
    expect(group.hits[0].excerpt).toBe('')
  })

  it('requires every word when some section matches them all', () => {
    const hits = engineWith()
      .search('button size')
      .flatMap(group => group.hits)
    expect(hits.map(hit => hit.id)).toContain('components/button#sizes')
    expect(hits.map(hit => hit.id)).not.toContain(
      'hooks/layout/use-media-query'
    )
    expect(hits[0].id).toBe('components/button#sizes')
  })

  it('tolerates a typo in longer words', () => {
    const hits = engineWith()
      .search('buton')
      .flatMap(group => group.hits)
    expect(hits.some(hit => hit.page === 'Button')).toBe(true)
  })

  it('matches camelCase names by their parts', () => {
    const [group] = engineWith().search('media query')
    expect(group.group).toBe('Hooks')
    expect(group.hits[0].page).toBe('useMediaQuery')
  })

  it('finds a page by one of its prop names', () => {
    const hits = engineWith()
      .search('iconPosition')
      .flatMap(group => group.hits)
    expect(hits[0].id).toBe('components/button')
  })

  it('groups hits, limits each group and keeps the total', () => {
    const groups = engineWith().search('size', { perGroup: 1 })
    const components = groups.find(group => group.group === 'Components')!
    expect(components.hits).toHaveLength(1)
    expect(components.total).toBeGreaterThan(1)
    const expanded = engineWith()
      .search('size', { perGroup: 1, expand: 'Components' })
      .find(group => group.group === 'Components')!
    expect(expanded.hits).toHaveLength(components.total)
  })

  it('marks the matched words in the excerpt, page and heading', () => {
    const hit = engineWith()
      .search('button size')
      .flatMap(group => group.hits)
      .find(item => item.id === 'components/button#sizes')!
    const marked = hit.excerptMatches.map(([start, end]) =>
      hit.excerpt.slice(start, end).toLowerCase()
    )
    expect(marked).toEqual(expect.arrayContaining(['button', 'size']))
    expect(hit.pageMatches).toEqual([[0, 6]])
    expect(hit.headingMatches).toEqual([[0, 5]])
  })

  it('caps very long queries', () => {
    const long = `button ${'x'.repeat(500)}`
    expect(() => engineWith().search(long)).not.toThrow()
    expect(queryTerms(long).join(' ').length).toBeLessThanOrEqual(100)
  })
})

describe('excerpts', () => {
  const text =
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. The button size follows the control scale and stays readable in every theme.'

  it('centres the excerpt on the first match with ellipses', () => {
    const { excerpt, excerptMatches } = buildExcerpt(text, ['button'])
    expect(excerpt.startsWith('…')).toBe(true)
    expect(excerpt).toContain('button size')
    expect(excerptMatches.length).toBeGreaterThan(0)
  })

  it('starts at the beginning when the match is early', () => {
    expect(buildExcerpt(text, ['lorem']).excerpt.startsWith('Lorem')).toBe(true)
  })

  it('highlights whole words that start with a term, case insensitive', () => {
    expect(matchRanges('Sizes and sizing', ['size', 'siz'])).toEqual([
      [0, 5],
      [10, 16],
    ])
    expect(matchRanges('resize', ['size'])).toEqual([])
  })
})
