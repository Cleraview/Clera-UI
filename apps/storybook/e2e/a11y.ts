import { readFileSync } from 'node:fs'
import { join } from 'node:path'

export const THEMES = ['light', 'dark'] as const
export type Theme = (typeof THEMES)[number]

export const BASELINE_PATH = join(__dirname, 'a11y-baseline.json')
export const RESULTS_DIR = join(__dirname, '..', 'test-results', 'a11y')
export const UPDATE = process.env.A11Y_UPDATE === '1'

export const WCAG_TAGS = [
  'wcag2a',
  'wcag2aa',
  'wcag21a',
  'wcag21aa',
  'wcag22aa',
]

interface IndexEntry {
  id: string
  title: string
  name: string
  type: 'story' | 'docs'
  tags?: string[]
}

export const readStories = (): IndexEntry[] => {
  const index = JSON.parse(
    readFileSync(
      join(__dirname, '..', 'storybook-static', 'index.json'),
      'utf8'
    )
  ) as { entries: Record<string, IndexEntry> }
  return Object.values(index.entries).filter(
    entry => entry.type === 'story' && entry.tags?.includes('test')
  )
}

export type Baseline = Record<string, string[]>

export const readBaseline = (): Baseline => {
  try {
    return JSON.parse(readFileSync(BASELINE_PATH, 'utf8')) as Baseline
  } catch {
    return {}
  }
}

export const baselineKey = (id: string, theme: Theme) => `${id} ${theme}`
