import { docsHref } from '@/utils/docsLinks'

export interface StoryIndexEntry {
  id: string
  title: string
  type: 'docs' | 'story'
  tags?: string[]
  description?: string
}

export interface StoryIndex {
  entries: Record<string, StoryIndexEntry>
}

export interface ComponentLink {
  name: string
  href: string
}

const COMPONENT_ROOT = 'Components/'
const HOOK_ROOT = 'Hooks/'
const HOOK_NAME = /^use[A-Z]/

const humanize = (value: string) => value.replace(/([a-z0-9])([A-Z])/g, '$1 $2')

function listUnder(
  index: StoryIndex,
  root: string,
  formatName: (name: string) => string,
  include: (name: string) => boolean = () => true
): ComponentLink[] {
  const byTitle = new Map<string, StoryIndexEntry>()
  Object.values(index.entries).forEach(entry => {
    if (!entry.title.startsWith(root)) return
    if (!include(entry.title.split('/').pop() ?? '')) return
    const current = byTitle.get(entry.title)
    if (!current || (entry.type === 'docs' && current.type !== 'docs')) {
      byTitle.set(entry.title, entry)
    }
  })

  return [...byTitle.values()]
    .map(entry => ({
      name: formatName(entry.title.split('/').pop() ?? entry.title),
      href: docsHref(entry.id, entry.type, './'),
    }))
    .sort((a, b) => a.name.localeCompare(b.name))
}

export function listComponents(index: StoryIndex): ComponentLink[] {
  return listUnder(index, COMPONENT_ROOT, humanize)
}

export function listHooks(index: StoryIndex): ComponentLink[] {
  return listUnder(
    index,
    HOOK_ROOT,
    name => name,
    name => HOOK_NAME.test(name)
  )
}
