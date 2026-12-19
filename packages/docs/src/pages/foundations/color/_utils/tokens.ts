export type TokenGroup =
  | 'Text'
  | 'Link'
  | 'Icon'
  | 'Border'
  | 'Background'
  | 'Accent'
  | 'Elevation'
  | 'Chart'

export const TOKEN_GROUPS: TokenGroup[] = [
  'Text',
  'Link',
  'Icon',
  'Border',
  'Background',
  'Accent',
  'Elevation',
  'Chart',
]

const PREFIXES: [string, string][] = [
  ['--background-color-ds-', 'bg-ds-'],
  ['--text-color-ds-', 'text-ds-'],
  ['--border-color-ds-', 'border-ds-'],
  ['--fill-ds-icon', 'fill-ds-icon'],
  ['--chart-ds-', 'chart-ds-'],
]

export const COLOR_TOKEN_PREFIXES = PREFIXES.map(([prefix]) => prefix)

export const isColorToken = (name: string) =>
  COLOR_TOKEN_PREFIXES.some(prefix => name.startsWith(prefix))

export const toClassName = (name: string) => {
  const match = PREFIXES.find(([prefix]) => name.startsWith(prefix))
  return match
    ? match[1] + name.slice(match[0].length)
    : name.replace(/^--/, '')
}

export const toUtility = (name: string) => {
  if (name.startsWith('--fill-ds-icon') || name.startsWith('--chart-ds-'))
    return `text-(${name})`
  return toClassName(name)
}

export const groupOf = (name: string): TokenGroup => {
  if (name.startsWith('--text-color-ds-link')) return 'Link'
  if (name.startsWith('--text-color-ds-')) return 'Text'
  if (name.startsWith('--fill-ds-icon')) return 'Icon'
  if (name.startsWith('--border-color-ds-')) return 'Border'
  if (name.startsWith('--chart-ds-')) return 'Chart'
  if (name.startsWith('--background-color-ds-elevation-')) return 'Elevation'
  if (name.startsWith('--background-color-ds-accent-')) return 'Accent'
  return 'Background'
}

export const matchesQuery = (name: string, query: string) => {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const haystack = `${name} ${toClassName(name)}`.toLowerCase()
  return words.every(word => haystack.includes(word))
}

export const groupTokens = (names: string[], query = '') => {
  const groups = new Map<TokenGroup, string[]>()
  for (const name of names) {
    if (!isColorToken(name) || !matchesQuery(name, query)) continue
    const group = groupOf(name)
    groups.set(group, [...(groups.get(group) ?? []), name])
  }
  return TOKEN_GROUPS.filter(group => groups.has(group)).map(group => ({
    group,
    tokens: groups.get(group) ?? [],
  }))
}
