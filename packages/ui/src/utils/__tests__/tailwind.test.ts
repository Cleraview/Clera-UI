import { cn } from '../tailwind'

describe('utils/tailwind (cn)', () => {
  it('should concatenate basic strings', () => {
    expect(cn('a', 'b', 'c')).toBe('a b c')
  })

  it('should handle conditional objects with truthy values', () => {
    const isLoggedIn = true
    const hasError = true
    expect(
      cn('base', {
        'user-active': isLoggedIn,
        'has-error': hasError,
      })
    ).toBe('base user-active has-error')
  })

  it('should ignore conditional objects with falsy values', () => {
    const isLoggedIn = false
    const hasError = null
    const hasWarning = undefined
    const count = 0
    expect(
      cn('base', {
        'user-active': isLoggedIn,
        'has-error': hasError,
        'has-warning': hasWarning,
        'has-items': count,
      })
    ).toBe('base')
  })

  it('should handle arrays, including nested ones', () => {
    expect(cn('a', ['b', 'c'], 'd', [['e', 'f']])).toBe('a b c d e f')
  })

  it('should handle mixed argument types (strings, objects, arrays)', () => {
    const hasError = true
    expect(
      cn(
        'base',
        hasError && 'error-class',
        ['foo', 'bar'],
        { 'baz-active': hasError, 'qux-active': false },
        null,
        undefined
      )
    ).toBe('base error-class foo bar baz-active')
  })

  it('should return an empty string if no valid classes are provided', () => {
    expect(cn(null, undefined, false, 0, { a: false, b: null })).toBe('')
  })

  it('keeps text size and design-system color classes together', () => {
    const classes = cn('text-ds-default text-ds-label-md')

    expect(classes).toMatch(/text-ds-label-md/)
    expect(classes).toMatch(/text-ds-default/)
  })

  it('should remove duplication classes', () => {
    const classes = cn('text-ds-default text-ds-label-md text-ds-destructive')

    expect(classes).toMatch(/text-ds-label-md/)
    expect(classes).toMatch(/text-ds-destructive/)
    expect(classes).not.toMatch(/text-ds-default/)
  })

  it('prefers state-prefixed `text-ds-*` tokens over base tokens', () => {
    const classes = cn([
      'relative flex items-center',
      'text-ds-label-md',
      'text-ds-default',
      'text-ds-destructive',
      'hover:text-ds-destructive',
      'focus:text-ds-default',
      'focus:bg-ds-destructive-subtle',
    ])

    expect(classes).toMatch(/text-ds-destructive/)
    expect(classes).toMatch(/hover:text-ds-destructive/)
    expect(classes).not.toMatch(/(?:^|\s)text-ds-default(?:$|\s)/)
    expect(classes).toMatch(/text-ds-label-md/)
    expect(classes).toMatch(/focus:bg-ds-destructive-subtle/)
  })

  it('prefers state-prefixed `bg-ds-*` and `border-ds-*` tokens over base tokens', () => {
    const classes = cn([
      'p-2',
      'bg-ds-accent',
      'hover:bg-ds-accent',
      'border-ds-accent',
      'focus:border-ds-accent',
    ])

    expect(classes).toMatch(/bg-ds-accent/)
    expect(classes).toMatch(/hover:bg-ds-accent/)
    expect(classes).toMatch(/border-ds-accent/)
    expect(classes).toMatch(/focus:border-ds-accent/)
  })

  it('does not treat dark:variant + base as duplicate', () => {
    const result = cn('dark:text-ds-default', 'text-ds-default')

    expect(result).toMatch(/dark:text-ds-default/)
    expect(result).toMatch(/(^|\s)text-ds-default(?:$|\s)/)
  })

  it('removes duplicate base tokens and duplicate dark: tokens', () => {
    const result1 = cn('text-ds-default', 'text-ds-default')
    expect((result1.match(/text-ds-default/g) || []).length).toBe(1)

    const result2 = cn('dark:text-ds-default', 'dark:text-ds-default')
    expect((result2.match(/dark:text-ds-default/g) || []).length).toBe(1)
  })

  it.each(['text-current', 'text-white', 'text-inherit'])(
    'lets a later %s replace a design-system text color',
    className => {
      expect(cn('text-ds-default', className)).toBe(className)
    }
  )

  it('keeps a text style when a color without a token follows it', () => {
    expect(cn('text-ds-default text-ds-strong', 'text-current')).toBe(
      'text-ds-strong text-current'
    )
  })

  describe('text styles', () => {
    it.each([
      ['text-ds-body-md', 'text-ds-subtle'],
      ['text-ds-code', 'text-ds-code-md'],
      ['text-ds-link', 'text-ds-strong'],
    ])('keeps %s together with %s', (firstClass, secondClass) => {
      expect(cn(firstClass, secondClass).split(' ').sort()).toEqual(
        [firstClass, secondClass].sort()
      )
    })

    it('lets a later size replace a text style', () => {
      expect(cn('text-ds-body-md', 'text-ds-heading-lg')).toBe(
        'text-ds-heading-lg'
      )
      expect(cn('text-ds-body-md', 'text-xl')).toBe('text-xl')
    })
  })

  describe('spacing tokens', () => {
    it('lets a later padding replace a padding token', () => {
      expect(cn('py-space-md', 'py-2')).toBe('py-2')
      expect(cn('py-space-sm', 'py-space-lg')).toBe('py-space-lg')
      expect(cn('px-space-md', 'px-0')).toBe('px-0')
    })

    it('lets a later margin or gap replace a spacing token', () => {
      expect(cn('mt-space-sm', 'mt-4')).toBe('mt-4')
      expect(cn('gap-space-sm', 'gap-gap-lg')).toBe('gap-gap-lg')
    })

    it('keeps padding on different sides', () => {
      expect(cn('pt-space-sm', 'pb-space-md')).toBe('pt-space-sm pb-space-md')
    })

    it('leaves unknown values alone', () => {
      expect(cn('p-space-huge', 'p-2')).toBe('p-space-huge p-2')
    })
  })

  describe('own animations', () => {
    it('lets a later animation replace ours in the same state', () => {
      expect(
        cn(
          'animate-ds-fade-in data-[state=exiting]:animate-ds-fade-out',
          'animate-none data-[state=exiting]:animate-none'
        )
      ).toBe('animate-none data-[state=exiting]:animate-none')
    })

    it('keeps animations of different states', () => {
      expect(cn('animate-ds-fade-in', 'motion-reduce:animate-none')).toBe(
        'animate-ds-fade-in motion-reduce:animate-none'
      )
    })
  })
})
