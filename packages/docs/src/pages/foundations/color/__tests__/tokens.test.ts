import {
  groupOf,
  groupTokens,
  isColorToken,
  matchesQuery,
  toClassName,
  toUtility,
} from '@/pages/foundations/color/_utils/tokens'

describe('token names', () => {
  it.each([
    ['--background-color-ds-primary-bold', 'bg-ds-primary-bold'],
    ['--text-color-ds-subtle', 'text-ds-subtle'],
    ['--border-color-ds-focused', 'border-ds-focused'],
    ['--fill-ds-icon-info', 'fill-ds-icon-info'],
    ['--chart-ds-categorical-1', 'chart-ds-categorical-1'],
  ])('turns %s into %s', (name, className) => {
    expect(toClassName(name)).toBe(className)
  })

  it('writes icon and chart tokens as arbitrary value classes', () => {
    expect(toUtility('--fill-ds-icon-info')).toBe('text-(--fill-ds-icon-info)')
    expect(toUtility('--text-color-ds-subtle')).toBe('text-ds-subtle')
  })

  it('only treats design system color variables as tokens', () => {
    expect(isColorToken('--text-color-ds-default')).toBe(true)
    expect(isColorToken('--color-violet-700')).toBe(false)
    expect(isColorToken('--spacing-space-md')).toBe(false)
  })

  it.each([
    ['--text-color-ds-link-pressed', 'Link'],
    ['--text-color-ds-default', 'Text'],
    ['--background-color-ds-elevation-surface', 'Elevation'],
    ['--background-color-ds-accent-blue-subtle', 'Accent'],
    ['--background-color-ds-info', 'Background'],
    ['--chart-ds-brand', 'Chart'],
  ])('puts %s in the %s group', (name, group) => {
    expect(groupOf(name)).toBe(group)
  })
})

describe('search', () => {
  it('matches every word against the variable and the class', () => {
    expect(matchesQuery('--background-color-ds-info-bold', 'bg info')).toBe(
      true
    )
    expect(
      matchesQuery('--background-color-ds-info-bold', 'info warning')
    ).toBe(false)
  })

  it('groups matching tokens in a fixed order and drops empty groups', () => {
    const groups = groupTokens(
      [
        '--chart-ds-info',
        '--text-color-ds-info',
        '--background-color-ds-info',
        '--text-color-ds-default',
        '--spacing-space-md',
      ],
      'info'
    )
    expect(groups).toEqual([
      { group: 'Text', tokens: ['--text-color-ds-info'] },
      { group: 'Background', tokens: ['--background-color-ds-info'] },
      { group: 'Chart', tokens: ['--chart-ds-info'] },
    ])
  })
})
