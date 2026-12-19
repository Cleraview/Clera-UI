import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import {
  auditContrast,
  auditThemes,
  buildPairs,
  exemptionFor,
  type ContrastResult,
} from '../audit'
import { readThemeTokens } from '../css'

const css = readFileSync(join(process.cwd(), 'dist/native/color.css'), 'utf8')
const results = auditContrast(css)

const describeFailure = (result: ContrastResult) =>
  `${result.theme}: ${result.foreground} (${result.foregroundHex}) on ${result.background} (${result.backgroundHex}) is ${result.ratio}:1, needs ${result.min}:1`

describe('token contrast', () => {
  it('checks text, icon, border and chart tokens in both themes', () => {
    const themes = new Set(results.map(result => result.theme))
    expect(themes).toEqual(new Set(['light', 'dark']))
    expect(results.some(result => result.kind === 'text')).toBe(true)
    expect(
      results.some(result => result.foreground.startsWith('--chart-ds-'))
    ).toBe(true)
  })

  it('meets WCAG AA for every checked pair', () => {
    const failures = results.filter(result => !result.pass).map(describeFailure)
    expect(failures).toEqual([])
  })

  it('checks inverse text on every bold background it is used on', () => {
    const pairs = buildPairs(Object.keys(parseNames(css)))
    expect(pairs).toContainEqual(
      expect.objectContaining({
        foreground: '--text-color-ds-inverse',
        background: '--background-color-ds-primary-bold',
      })
    )
    expect(pairs).toContainEqual(
      expect.objectContaining({
        foreground: '--text-color-ds-warning-inverse',
        background: '--background-color-ds-warning-bold',
      })
    )
  })
})

describe('auditThemes', () => {
  it('gives the same results for token maps as for CSS text', () => {
    expect(auditThemes(readThemeTokens(css))).toEqual(results)
  })
})

describe('regressions', () => {
  it('reports a token that drops below its minimum', () => {
    const broken = `:root {
  --background-color-ds-elevation-surface: #FFFFFF;
  --text-color-ds-subtle: #BBBBBB;
  --border-color-ds-input: #DDDDDD;
}
[data-theme='dark'] {
  --background-color-ds-elevation-surface: #1F1F21;
}`
    const failures = auditContrast(broken).filter(result => !result.pass)
    expect(failures.map(describeFailure)).toEqual([
      'light: --text-color-ds-subtle (#BBBBBB) on --background-color-ds-elevation-surface (#FFFFFF) is 1.92:1, needs 4.5:1',
      'light: --border-color-ds-input (#DDDDDD) on --background-color-ds-elevation-surface (#FFFFFF) is 1.36:1, needs 3:1',
    ])
  })
})

describe('exemptions', () => {
  it.each([
    '--text-color-ds-disabled',
    '--fill-ds-icon-inverse',
    '--border-color-ds-default',
    '--chart-ds-categorical-1-hovered',
  ])('exempts %s with a reason', token => {
    expect(exemptionFor(token)?.reason).toEqual(expect.any(String))
  })

  it.each([
    '--text-color-ds-subtle',
    '--border-color-ds-input',
    '--fill-ds-icon-subtle',
    '--chart-ds-categorical-2',
  ])('still checks %s', token => {
    expect(exemptionFor(token)).toBeUndefined()
  })
})

function parseNames(source: string) {
  return Object.fromEntries(
    [...source.matchAll(/(--[a-z0-9-]+):/g)].map(([, name]) => [name, true])
  )
}
