import { composite, contrastRatio, parseColor, toHex, type Rgb } from './color'
import { readThemeTokens, type Theme, type ThemeTokens } from './css'

export const TEXT_MIN = 4.5
export const NON_TEXT_MIN = 3

export const SURFACES = [
  '--background-color-ds-elevation-surface',
  '--background-color-ds-elevation-surface-sunken',
  '--background-color-ds-elevation-surface-raised',
  '--background-color-ds-elevation-surface-overlay',
]

export const CODE_SURFACE = '--background-color-ds-elevation-surface-sunken'

const BOLD_TONES = [
  'primary',
  'selected',
  'brand',
  'success',
  'info',
  'destructive',
  'discovery',
]

const SUBTLE_TONES = ['info', 'success', 'warning', 'destructive', 'discovery']

export type PairKind = 'text' | 'non-text'

export interface ContrastPair {
  foreground: string
  background: string
  min: number
  kind: PairKind
}

export interface ContrastResult extends ContrastPair {
  theme: Theme
  ratio: number
  pass: boolean
  foregroundHex: string
  backgroundHex: string
}

export interface Exemption {
  pattern: RegExp
  reason: string
}

export const EXEMPT: Exemption[] = [
  {
    pattern: /-disabled$/,
    reason: 'WCAG 1.4.3 and 1.4.11 exclude inactive components',
  },
  {
    pattern: /^--(text-color-ds|fill-ds-icon)-(inverse|warning-inverse|on-scrim)$/,
    reason: 'Only used on bold or scrim backgrounds, checked as pairs',
  },
  {
    pattern: /^--border-color-ds-(default|inverse)$/,
    reason: 'Decorative dividers, not the boundary of a control',
  },
  { pattern: /-(hovered|pressed)$/, reason: 'Interaction states of a checked token' },
]

export const exemptionFor = (token: string) =>
  EXEMPT.find(({ pattern }) => pattern.test(token))

const isFor = (prefix: string) => (name: string) =>
  name.startsWith(prefix) && !exemptionFor(name)

export const buildPairs = (names: string[]): ContrastPair[] => {
  const has = new Set(names)
  const pairs: ContrastPair[] = []
  const add = (
    foreground: string,
    background: string,
    min: number,
    kind: PairKind
  ) => {
    if (has.has(foreground) && has.has(background))
      pairs.push({ foreground, background, min, kind })
  }

  const isCode = (name: string) => name.startsWith('--text-color-ds-code')

  for (const surface of SURFACES) {
    for (const name of names.filter(isFor('--text-color-ds-')))
      if (!isCode(name)) add(name, surface, TEXT_MIN, 'text')
    for (const prefix of ['--fill-ds-icon', '--border-color-ds-', '--chart-ds-'])
      for (const name of names.filter(isFor(prefix)))
        add(name, surface, NON_TEXT_MIN, 'non-text')
  }

  for (const name of names.filter(isFor('--text-color-ds-code')))
    add(name, CODE_SURFACE, TEXT_MIN, 'text')

  for (const tone of BOLD_TONES)
    add(
      '--text-color-ds-inverse',
      `--background-color-ds-${tone}-bold`,
      TEXT_MIN,
      'text'
    )
  add(
    '--text-color-ds-inverse',
    '--background-color-ds-neutral-bold',
    TEXT_MIN,
    'text'
  )
  add(
    '--text-color-ds-warning-inverse',
    '--background-color-ds-warning-bold',
    TEXT_MIN,
    'text'
  )
  add('--text-color-ds-on-scrim', '--background-color-ds-scrim', TEXT_MIN, 'text')

  for (const tone of SUBTLE_TONES) {
    add('--text-color-ds-default', `--background-color-ds-${tone}`, TEXT_MIN, 'text')
    add(`--text-color-ds-${tone}`, `--background-color-ds-${tone}`, TEXT_MIN, 'text')
  }
  add(
    '--text-color-ds-selected',
    '--background-color-ds-selected',
    TEXT_MIN,
    'text'
  )
  add('--text-color-ds-default', '--background-color-ds-input', TEXT_MIN, 'text')

  return pairs
}

const resolveBackground = (
  value: string,
  page: Rgb
): Rgb => composite(parseColor(value), page)

export const auditContrast = (css: string): ContrastResult[] =>
  auditThemes(readThemeTokens(css))

export const auditThemes = (themes: ThemeTokens): ContrastResult[] => {
  const results: ContrastResult[] = []
  for (const theme of ['light', 'dark'] as const) {
    const tokens = themes[theme]
    const page = composite(parseColor(tokens[SURFACES[0]]), [255, 255, 255])
    for (const pair of buildPairs(Object.keys(tokens))) {
      const background = resolveBackground(tokens[pair.background], page)
      const foreground = composite(parseColor(tokens[pair.foreground]), background)
      const ratio = Math.round(contrastRatio(foreground, background) * 100) / 100
      results.push({
        ...pair,
        theme,
        ratio,
        pass: ratio >= pair.min,
        foregroundHex: toHex(foreground),
        backgroundHex: toHex(background),
      })
    }
  }
  return results
}
