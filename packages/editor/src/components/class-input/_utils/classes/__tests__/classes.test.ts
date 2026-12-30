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
    expect(entryOf('text-ds-heading-md')?.source).toBe('token')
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
    const results = find('text-')
    expect(results[0].source).toBe('token')
    expect(results.map(result => result.source)).toContain('tailwind')
  })

  it('finds our text styles without typing the ds prefix', () => {
    expect(names('text-body')).toContain('text-ds-body-md')
    expect(names('text-muted')[0]).toBe('text-ds-muted')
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

  it('finds classes typed without dashes', () => {
    expect(names('textred').slice(0, 3)).toEqual(names('text-red').slice(0, 3))
    expect(names('bgdsbrand')[0]).toBe('bg-ds-brand')
    expect(names('bgred500')).toContain('bg-red-500')
  })

  it('finds a dashless part after the first dash', () => {
    expect(names('red500')).toEqual(
      expect.arrayContaining(['bg-red-500', 'text-red-500'])
    )
  })

  it('keeps the variant on dashless matches', () => {
    expect(names('hover:textred')[0]).toMatch(/^hover:text-red-/)
  })

  it('finds nothing for letters no class starts with', () => {
    expect(names('zzqx')).toEqual([])
  })

  it('includes typography utilities from the tokens', () => {
    expect(names('text-ds-heading-l')).toContain('text-ds-heading-lg')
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

describe('classes already in the value', () => {
  const suggestAt = (text: string, isExplicit = false) =>
    classSuggestionsAt(
      { text, caret: text.length, isExplicit, limit: 40, catalog },
      { start: 0, end: text.length }
    )
  const valuesAt = (text: string, isExplicit = false) =>
    suggestAt(text, isExplicit).items.map(item => item.value)

  it('hides a class that is already used', () => {
    expect(valuesAt('bg-ds-')).toContain('bg-ds-brand')
    expect(valuesAt('bg-ds-brand p-2 bg-ds-')).not.toContain('bg-ds-brand')
  })

  it('counts only the classes that are still offered', () => {
    expect(suggestAt('bg-ds-brand bg-ds-').total).toBe(
      suggestAt('bg-ds-').total - 1
    )
  })

  it('still offers the class with a different variant', () => {
    expect(valuesAt('bg-ds-brand hover:bg-ds-')).toContain('hover:bg-ds-brand')
    expect(valuesAt('hover:bg-ds-brand bg-ds-')).toContain('bg-ds-brand')
  })

  it('does not count the fragment being typed as used', () => {
    expect(valuesAt('bg-ds-brand')).toContain('bg-ds-brand-bold')
  })

  it('hides used classes while browsing', () => {
    expect(valuesAt('absolute ', true)).not.toContain('absolute')
  })

  it('only looks inside the edited range', () => {
    const text = '"bg-ds-brand", "bg-ds-'
    const { items } = classSuggestionsAt(
      { text, caret: text.length, isExplicit: false, limit: 40, catalog },
      { start: 16, end: text.length }
    )
    expect(items.map(item => item.value)).toContain('bg-ds-brand')
  })
})

describe('typing forward', () => {
  const fresh = (fragment: string) => {
    suggestClasses('zzzz', catalog)
    return suggestClasses(fragment, catalog)
  }

  it('gives the same results as a fresh search', () => {
    const typed = ['b', 'bg', 'bg-', 'bg-d', 'bg-ds', 'bg-ds-b', 'bg-ds-br']
    typed.forEach(fragment => {
      const narrowed = suggestClasses(fragment, catalog)
      expect(narrowed).toEqual(fresh(fragment))
    })
  })

  it('searches everything again after deleting', () => {
    suggestClasses('textred', catalog)
    expect(suggestClasses('text', catalog)).toEqual(fresh('text'))
  })
})

describe('close matches', () => {
  const closeNames = (fragment: string) => names(fragment).slice(0, 5)

  it.each(['texyell', 'txtyll', 'tellow'])(
    'finds text-yellow for "%s"',
    fragment => {
      expect(closeNames(fragment)[0]).toMatch(/^text-yellow-/)
    }
  )

  it('finds red shades when the first letter is missing', () => {
    const allNames = suggestClasses('ed00', catalog, 1000).items.map(
      item => item.value
    )
    expect(allNames).toEqual(
      expect.arrayContaining(['bg-red-500', 'text-red-500', 'ring-red-500'])
    )
    expect(
      names('ed00')
        .slice(0, 10)
        .every(name => name.includes('red'))
    ).toBe(true)
  })

  it('only runs when nothing matches exactly', () => {
    expect(suggestClasses('bg-ds-', catalog).isFuzzy).toBe(false)
    expect(suggestClasses('ed00', catalog).isFuzzy).toBe(true)
  })

  it('needs at least three letters', () => {
    expect(suggestClasses('ed', catalog).isFuzzy).toBe(false)
  })

  it('drops weak scattered matches', () => {
    const allNames = suggestClasses('ed00', catalog, 1000).items.map(
      item => item.value
    )
    expect(allNames).not.toContain('bg-emerald-500')
  })
})

describe('typing mistakes', () => {
  it.each([
    ['flexx', /^flex$/],
    ['texxt-red', /^text-red-/],
    ['bgg-red', /^bg-red-/],
    ['felx', /^flex$/],
    ['txet-red', /^text-red-/],
    ['hiddne', /^hidden$/],
    ['trunacte', /^truncate$/],
    ['curspoint', /^cursor-pointer$/],
    ['pntrevnts', /^pointer-events-/],
    ['jstfycntr', /^justify-center$/],
    ['oveflow', /^overflow-/],
  ])('suggests the intended class for "%s"', (fragment, expected) => {
    expect(names(fragment)[0]).toMatch(expected)
  })

  it.each(['TEXT-RED', 'BgRed', 'FLEX'])(
    'ignores letter case in "%s"',
    fragment => {
      expect(names(fragment).length).toBeGreaterThan(0)
    }
  )

  it('inserts a lowercase variant', () => {
    expect(names('HOVER:BG-RED')[0]).toMatch(/^hover:bg-red-/)
  })

  it.each(['asdfgh', 'qwerty', 'zxcv', 'kjkjkj'])(
    'finds nothing for random letters "%s"',
    fragment => {
      expect(names(fragment)).toEqual([])
    }
  )
})

describe('matched letters', () => {
  const indexesOf = (fragment: string, value: string) =>
    suggestClasses(fragment, catalog).items.find(item => item.value === value)
      ?.matchedIndexes

  it('marks a typed prefix', () => {
    expect(indexesOf('bg-ds-', 'bg-ds-brand')).toEqual([0, 1, 2, 3, 4, 5])
  })

  it('marks the variant and the class part', () => {
    expect(indexesOf('hover:bg-ds-bra', 'hover:bg-ds-brand')).toEqual(
      Array.from({ length: 15 }, (_value, index) => index)
    )
  })

  it('marks letters typed without dashes', () => {
    expect(indexesOf('textred', 'text-red-500')).toEqual([0, 1, 2, 3, 5, 6, 7])
  })

  it('marks scattered letters of a close match', () => {
    expect(indexesOf('ed00', 'bg-red-500')).toEqual([4, 5, 8, 9])
  })
})

describe('close matches in the background', () => {
  const later = (fragment: string) =>
    suggestClasses(fragment, catalog, MAX_SUGGESTIONS, new Set(), {
      defersCloseMatches: true,
    })

  it('answers strict matches right away', () => {
    const result = later('text-yel')
    expect(result.closeMatchesLater).toBeUndefined()
    expect(result.items.length).toBeGreaterThan(0)
  })

  it('hands close matches to a later search', async () => {
    const result = later('txtyll')
    expect(result.items).toEqual([])
    const found = await result.closeMatchesLater?.(new AbortController().signal)
    expect(found).toEqual(suggestClasses('txtyll', catalog))
  })

  it('keeps the fragment on a later search', async () => {
    const text = 'flex txtyll'
    const result = classSuggestionsAt(
      {
        text,
        caret: text.length,
        isExplicit: false,
        limit: MAX_SUGGESTIONS,
        catalog,
        defersCloseMatches: true,
      },
      { start: 0, end: text.length }
    )
    const found = await result.closeMatchesLater?.(new AbortController().signal)
    expect(found?.fragment).toEqual(result.fragment)
    expect(found?.isFuzzy).toBe(true)
  })
})
