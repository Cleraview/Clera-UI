const MODIFIERS = ['metaKey', 'ctrlKey', 'shiftKey', 'altKey'] as const

export const isNavigationClick = (event: MouseEvent, current: Location) => {
  if (event.button !== 0) return false
  if (MODIFIERS.some(key => event[key])) return false
  const target = event.target
  if (!(target instanceof Element)) return false
  const link = target.closest('a[href]')
  if (!(link instanceof HTMLAnchorElement)) return false
  if (link.hasAttribute('download')) return false
  if (link.target && link.target !== '_self') return false
  const url = new URL(link.href, current.href)
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return false
  if (url.origin !== current.origin) return false
  return url.pathname !== current.pathname || url.search !== current.search
}

type HistoryMethod = History['pushState']

const urlListeners = new Set<() => void>()
let originals: { push: HistoryMethod; replace: HistoryMethod } | null = null
let patched: { push: HistoryMethod; replace: HistoryMethod } | null = null

const notify = () => urlListeners.forEach(listener => listener())

const wrap = (method: HistoryMethod): HistoryMethod =>
  function (this: History, ...args) {
    const before = window.location.href
    const result = method.apply(this, args)
    if (window.location.href !== before) void Promise.resolve().then(notify)
    return result
  }

const patch = () => {
  originals = {
    push: window.history.pushState,
    replace: window.history.replaceState,
  }
  patched = { push: wrap(originals.push), replace: wrap(originals.replace) }
  window.history.pushState = patched.push
  window.history.replaceState = patched.replace
  window.addEventListener('popstate', notify)
}

const unpatch = () => {
  window.removeEventListener('popstate', notify)
  if (originals && patched) {
    if (window.history.pushState === patched.push) {
      window.history.pushState = originals.push
    }
    if (window.history.replaceState === patched.replace) {
      window.history.replaceState = originals.replace
    }
  }
  originals = null
  patched = null
}

export const watchUrl = (listener: () => void) => {
  if (urlListeners.size === 0) patch()
  urlListeners.add(listener)
  return () => {
    urlListeners.delete(listener)
    if (urlListeners.size === 0) unpatch()
  }
}
