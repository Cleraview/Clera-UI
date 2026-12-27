import {
  easeTokenLabel,
  readEaseTokenNames,
} from '@/components/bezier-editor/_utils/easeTokens'
import { resolveEasing } from '@/components/bezier-editor/_utils/resolveEasing'

describe('ease tokens', () => {
  let style: HTMLStyleElement

  beforeEach(() => {
    style = document.createElement('style')
    style.textContent =
      ':root { --ease-ds-standard: cubic-bezier(0.2, 0, 0, 1); --ease-ds-spring: cubic-bezier(0.34, 1.56, 0.64, 1); --other: 1px; }'
    document.head.appendChild(style)
  })

  afterEach(() => {
    style.remove()
    document.documentElement.style.removeProperty('--ease-ds-standard')
  })

  it('finds ease tokens in the page styles', () => {
    expect(readEaseTokenNames(document)).toEqual([
      '--ease-ds-standard',
      '--ease-ds-spring',
    ])
  })

  it('labels tokens in start case', () => {
    expect(easeTokenLabel('--ease-ds-ease-out-soft')).toBe('Ease Out Soft')
  })

  it('resolves a token variable to its points', () => {
    document.documentElement.style.setProperty(
      '--ease-ds-standard',
      'cubic-bezier(0.2, 0, 0, 1)'
    )
    expect(
      resolveEasing('var(--ease-ds-standard)', document.documentElement)
    ).toEqual([0.2, 0, 0, 1])
    expect(resolveEasing('var(--missing)', document.documentElement)).toBeNull()
  })
})
