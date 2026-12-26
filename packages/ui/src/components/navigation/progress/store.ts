type EntryKind = 'navigation' | 'task'

const entries = new Map<number, EntryKind>()
const listeners = new Set<() => void>()
let nextId = 0
let active = false

const sync = () => {
  const next = entries.size > 0
  if (next === active) return
  active = next
  listeners.forEach(listener => listener())
}

const add = (kind: EntryKind) => {
  const id = ++nextId
  entries.set(id, kind)
  sync()
  return () => {
    if (entries.delete(id)) sync()
  }
}

const finishNavigations = () => {
  entries.forEach((kind, id) => {
    if (kind === 'navigation') entries.delete(id)
  })
  sync()
}

export const navigationProgress = {
  start: (): (() => void) => add('navigation'),
  done: () => {
    const ids = [...entries.keys()].filter(
      id => entries.get(id) === 'navigation'
    )
    const last = ids.at(-1)
    if (last === undefined) return
    entries.delete(last)
    sync()
  },
  track: <T>(work: Promise<T>): Promise<T> => {
    const finish = add('task')
    return work.finally(finish)
  },
  reset: () => {
    entries.clear()
    sync()
  },
  isActive: () => active,
}

export const navigationStore = {
  subscribe: (listener: () => void) => {
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
    }
  },
  getSnapshot: () => active,
  getServerSnapshot: () => false,
  finishNavigations,
}

export type NavigationProgressApi = typeof navigationProgress
