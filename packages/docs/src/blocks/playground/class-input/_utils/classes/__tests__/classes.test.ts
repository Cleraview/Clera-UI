import {
  MAX_SUGGESTIONS,
  browseClasses,
  classSuggestionsAt,
  classFragmentAt,
  loadClassCatalog,
  holdsClasses,
  replaceFragment,
  stringValueAt,
  suggestClasses,
} from '..'
import type { ClassCatalog } from '..'

let catalog: ClassCatalog

beforeAll(async () => {
  catalog = await loadClassCatalog()
})

const find = (fragment: string) => suggestClasses(fragment, catalog).items

const names = (fragment: string) =>
  find(fragment).map(suggestion => suggestion.value)

const entryOf = (className: string) =>
  catalog.classes.find(entry => entry.className === className)

describe('class catalog', () => {
  it('holds every Tailwind utility next to our tokens', () => {
    expect(catalog.classes.length).toBeGreaterThan(10000)
    expect(entryOf('ring-red-500')?.source).toBe('tailwind')
    expect(entryOf('text-sm')?.source).toBe('tailwind')
    expect(entryOf('font-bold')?.source).toBe('tailwind')
  })

  it('maps token variables to their utility names', () => {
    expect(entryOf('bg-ds-primary-bold')).toMatchObject({
      kind: 'color',
      source: 'token',
      detail: '--background-color-ds-primary-bold',
    })
    expect(entryOf('text-ds-default')?.detail).toBe('--text-color-ds-default')
    expect(entryOf('border-ds-default')?.detail).toBe(
      '--border-color-ds-default'
    )
    expect(entryOf('p-space-md')?.detail).toBe('--spacing-space-md')
    expect(entryOf('bg-color-ds-primary-bold')).toBeUndefined()
    expect(entryOf('text-color-ds-default')).toBeUndefined()
  })

  it('offers token variables for utilities without a token name', () => {
    expect(entryOf('outline-(--border-color-ds-focused)')?.source).toBe('token')
    expect(entryOf('duration-(--duration-ds-fast)')?.source).toBe('token')
  })

  it('labels plugin and Clera utilities apart from Tailwind', () => {
    expect(entryOf('animate-in')?.source).toBe('plugin')
    expect(entryOf('blur-in-sm')?.source).toBe('plugin')
    expect(entryOf('animate-ds-fade-in')?.source).toBe('custom')
    expect(entryOf('text-heading-md')?.source).toBe('token')
  })

  it('keeps a swatch for color utilities', () => {
    expect(entryOf('bg-red-500')?.swatch).toBe('var(--color-red-500)')
    expect(entryOf('flex')?.swatch).toBeUndefined()
  })
})

describe('suggestClasses', () => {
  it('puts our token classes first', () => {
    const results = find('bg-ds-pri')
    expect(results[0].value).toMatch(/^bg-ds-primary/)
    expect(results.every(result => result.source === 'token')).toBe(true)
  })

  it('ranks tokens above Tailwind for the same prefix', () => {
    const results = find('text-s')
    expect(results[0].source).toBe('token')
    expect(results.map(result => result.value)).toContain('text-sm')
  })

  it('suggests spacing tokens and core utilities', () => {
    expect(names('py-space')).toContain('py-space-md')
    expect(names('items-c')[0]).toBe('items-center')
    expect(names('ring-re')).toContain('ring-red-500')
  })

  it('keeps room for Tailwind next to many token matches', () => {
    const results = names('ring-')
    expect(results).toContain('ring-2')
    expect(results).toContain('ring-(--border-color-ds-focused)')
  })

  it('finds token variable forms by their short name', () => {
    expect(names('outline-ds-foc')[0]).toBe(
      'outline-(--border-color-ds-focused)'
    )
  })

  it('inserts the real class when the short decoration name is typed', () => {
    const [first] = find('decoration-ds-destr')
    expect(first.value).toBe('decoration-(--text-color-ds-destructive)')
    expect(first.alias).toBe('decoration-ds-destructive')
  })

  it('caps the list and reports the full count', () => {
    const { items, total } = suggestClasses('bg-', catalog)
    expect(items).toHaveLength(MAX_SUGGESTIONS)
    expect(total).toBeGreaterThan(MAX_SUGGESTIONS)
  })

  it('keeps the variant in front of the suggestion', () => {
    expect(names('hover:bg-ds-neutral')[0]).toMatch(/^hover:bg-ds-neutral/)
    expect(names('dark:hov')).toContain('dark:hover:')
  })

  it('offers variants and nothing for an empty fragment', () => {
    expect(names('hov')).toContain('hover:')
    expect(names('group-h')).toContain('group-hover:')
    expect(names('')).toEqual([])
    expect(names('dark:')).toEqual([])
  })

  it('returns nothing before the catalog loads', () => {
    expect(suggestClasses('bg-', null)).toEqual({ items: [], total: 0 })
  })

  it('matches inside a class name', () => {
    expect(names('subtlest')[0]).toContain('subtlest')
  })

  it('includes typography utilities from the tokens', () => {
    expect(names('text-heading-l')).toContain('text-heading-lg')
  })
})

describe('class fragments', () => {
  it('finds the word under the caret', () => {
    expect(classFragmentAt('flex bg-ds-pri gap-2', 14)).toEqual({
      start: 5,
      end: 14,
      text: 'bg-ds-pri',
    })
  })

  it('replaces the whole word and puts the caret after it', () => {
    const fragment = classFragmentAt('flex bg-ds-pri gap-2', 10)
    expect(
      replaceFragment('flex bg-ds-pri gap-2', fragment, 'bg-ds-primary')
    ).toEqual({ value: 'flex bg-ds-primary gap-2', caret: 18 })
  })

  it('stays inside the given range', () => {
    const text = '"a": "py-2 bg"'
    expect(classFragmentAt(text, 13, { start: 6, end: 13 })).toEqual({
      start: 11,
      end: 13,
      text: 'bg',
    })
  })
})

describe('stringValueAt', () => {
  const text = '{\n  "header": "py-2 bg-ds",\n  "title": "x"\n}'

  it('finds the value string and its key', () => {
    const offset = text.indexOf('bg-ds') + 5
    expect(stringValueAt(text, offset)).toEqual({
      key: 'header',
      start: text.indexOf('py-2'),
      end: text.indexOf('",\n  "title'),
    })
  })

  it('ignores keys and positions outside strings', () => {
    expect(stringValueAt(text, text.indexOf('header') + 2)).toBeNull()
    expect(stringValueAt(text, 1)).toBeNull()
  })
})

describe('holdsClasses', () => {
  it('knows which props and keys hold classes', () => {
    expect(holdsClasses('classNames', 'header')).toBe(true)
    expect(holdsClasses('items', 'className')).toBe(true)
    expect(holdsClasses('items', 'label')).toBe(false)
    expect(holdsClasses('className')).toBe(true)
  })
})

describe('browsing classes', () => {
  it('lists every class from A when asked with nothing typed', () => {
    const { items, total } = classSuggestionsAt(
      { text: '', caret: 0, isExplicit: true, limit: 40, catalog },
      { start: 0, end: 0 }
    )
    const names = items.map(item => item.value)
    expect(total).toBe(catalog.classes.length)
    expect(names).toHaveLength(40)
    expect(names[0]).toBe('absolute')
    expect(names.slice(0, 5).every(name => name.startsWith('a'))).toBe(true)
  })

  it('keeps a typed variant in front while browsing', () => {
    const { items } = classSuggestionsAt(
      { text: 'hover:', caret: 6, isExplicit: true, limit: 5, catalog },
      { start: 0, end: 6 }
    )
    expect(items.every(item => item.value.startsWith('hover:'))).toBe(true)
  })

  it('stays closed on an empty fragment unless asked', () => {
    expect(
      classSuggestionsAt(
        { text: '', caret: 0, isExplicit: false, limit: 40, catalog },
        { start: 0, end: 0 }
      ).items
    ).toEqual([])
  })

  it('loads more with a larger limit', () => {
    expect(browseClasses(catalog, '', 80).items).toHaveLength(80)
  })
})
