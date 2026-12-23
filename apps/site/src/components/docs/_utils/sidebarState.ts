export const SIDEBAR_STORAGE_KEY = 'docs-sidebar'

export const readSidebarCollapsed = () => {
  try {
    return localStorage.getItem(SIDEBAR_STORAGE_KEY) === 'collapsed'
  } catch {
    return false
  }
}

export const writeSidebarCollapsed = (collapsed: boolean) => {
  try {
    localStorage.setItem(
      SIDEBAR_STORAGE_KEY,
      collapsed ? 'collapsed' : 'expanded'
    )
  } catch {}
}

export const subscribeWideTab = (onChange: (wide: boolean) => void) => {
  let last: boolean | undefined
  const read = () => {
    const wide = Boolean(document.querySelector('[data-doc-tabs][data-wide]'))
    if (wide === last) return
    last = wide
    onChange(wide)
  }
  const observer = new MutationObserver(read)
  observer.observe(document.body, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ['data-wide'],
  })
  read()
  return () => observer.disconnect()
}
