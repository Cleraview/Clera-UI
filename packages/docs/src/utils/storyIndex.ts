export interface StoryIndexEntry {
  id: string
  title: string
  type: 'docs' | 'story'
}

export interface StoryIndex {
  entries: Record<string, StoryIndexEntry>
}

export interface ComponentLink {
  name: string
  href: string
}

const COMPONENT_ROOT = 'UI/'

const humanize = (value: string) => value.replace(/([a-z0-9])([A-Z])/g, '$1 $2')

export function listComponents(index: StoryIndex): ComponentLink[] {
  const byTitle = new Map<string, StoryIndexEntry>()
  Object.values(index.entries).forEach(entry => {
    if (!entry.title.startsWith(COMPONENT_ROOT)) return
    const current = byTitle.get(entry.title)
    if (!current || (entry.type === 'docs' && current.type !== 'docs')) {
      byTitle.set(entry.title, entry)
    }
  })

  return [...byTitle.values()]
    .map(entry => ({
      name: humanize(entry.title.split('/').pop() ?? entry.title),
      href: `./?path=/${entry.type === 'docs' ? 'docs' : 'story'}/${entry.id}`,
    }))
    .sort((a, b) => a.name.localeCompare(b.name))
}
