import type { NavigationMenuItemDef } from '@clera/ui'

const PER_GROUP = 6

export interface PopularResult {
  id: string
  title: string
  tag?: string
  section?: boolean
  nested?: boolean
}

export interface PopularGroup {
  id: string
  label: string
  results: PopularResult[]
}

const text = (node: unknown) => (typeof node === 'string' ? node : undefined)

const entriesOf = (section: NavigationMenuItemDef): PopularResult[] => {
  const cards = (section.items ?? []).map(card => ({
    title: text(card.title),
    href: card.href,
    tag: undefined as string | undefined,
  }))
  const links = (section.groups ?? []).flatMap(group =>
    group.items.map(link => ({
      title: text(link.title),
      href: link.href,
      tag: text(group.title),
    }))
  )
  const seen = new Set<string>()
  return [...cards, ...links].flatMap(entry => {
    if (!entry.title || !entry.href || seen.has(entry.href)) return []
    seen.add(entry.href)
    return [{ id: entry.href, title: entry.title, tag: entry.tag }]
  })
}

const resultsOf = (section: NavigationMenuItemDef): PopularResult[] => {
  const label = text(section.label)
  const entries = entriesOf(section).slice(0, PER_GROUP)
  if (!label || !entries.length) return []
  const href = section.footer?.href ?? section.href
  if (!href) return entries
  return [
    { id: href, title: label, section: true },
    ...entries.map(entry => ({ ...entry, nested: true })),
  ]
}

export const popularGroups = (
  menu: NavigationMenuItemDef[],
  label: string
): PopularGroup[] => {
  const results = menu.flatMap(resultsOf)
  return results.length ? [{ id: 'popular', label, results }] : []
}
