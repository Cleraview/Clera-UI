import type { ContrastResult } from '@tokens/contrast'
import {
  collectTokenNames,
  normalizeColor,
  worstResults,
} from '@/pages/foundations/color/_hooks/useThemeTokens'

const style = (names: string[]) =>
  Object.assign([...names], {
    length: names.length,
  }) as unknown as CSSStyleDeclaration

describe('collectTokenNames', () => {
  it('walks nested rules and keeps only color tokens, sorted', () => {
    const names = collectTokenNames([
      { style: style(['--text-color-ds-subtle', '--spacing-space-md']) },
      {
        cssRules: [
          {
            style: style([
              '--chart-ds-categorical-10',
              '--chart-ds-categorical-2',
            ]),
          },
        ],
      },
    ])
    expect(names).toEqual([
      '--chart-ds-categorical-2',
      '--chart-ds-categorical-10',
      '--text-color-ds-subtle',
    ])
  })
})

describe('normalizeColor', () => {
  it('turns any color the browser reports into rgba', () => {
    expect(normalizeColor('rgb(255, 0, 0)')).toBe('rgba(255, 0, 0, 1)')
    expect(normalizeColor('color(srgb 0 0 0 / 0.5)')).toBe('rgba(0, 0, 0, 0.5)')
  })

  it('returns null for colors it cannot read', () => {
    expect(normalizeColor('hsl(0 0% 0%)')).toBeNull()
  })
})

const result = (
  foreground: string,
  background: string,
  ratio: number,
  min = 4.5
): ContrastResult => ({
  foreground,
  background,
  ratio,
  min,
  kind: 'text',
  theme: 'light',
  pass: ratio >= min,
  foregroundHex: '#000000',
  backgroundHex: '#FFFFFF',
})

describe('worstResults', () => {
  it('keeps the pair closest to failing for each token', () => {
    const worst = worstResults([
      result(
        '--text-color-ds-subtle',
        '--background-color-ds-elevation-surface',
        7
      ),
      result(
        '--text-color-ds-subtle',
        '--background-color-ds-elevation-surface-sunken',
        5.1
      ),
    ])
    expect(worst.get('light:--text-color-ds-subtle')?.ratio).toBe(5.1)
  })

  it('gives bold backgrounds the ratio of the text on them, but not surfaces', () => {
    const worst = worstResults([
      result(
        '--text-color-ds-inverse',
        '--background-color-ds-primary-bold',
        6.2
      ),
      result(
        '--text-color-ds-default',
        '--background-color-ds-elevation-surface',
        16
      ),
    ])
    expect(worst.get('light:--background-color-ds-primary-bold')?.ratio).toBe(
      6.2
    )
    expect(worst.has('light:--background-color-ds-elevation-surface')).toBe(
      false
    )
  })
})
