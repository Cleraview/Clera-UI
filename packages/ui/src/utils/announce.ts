const CLEAR_AFTER_MS = 7000

let region: HTMLElement | null = null
let clearTimer: ReturnType<typeof setTimeout> | undefined

const createRegion = () => {
  const element = document.createElement('div')
  element.setAttribute('role', 'status')
  element.setAttribute('aria-live', 'polite')
  element.setAttribute('aria-atomic', 'true')
  element.setAttribute('data-clera-announcer', '')
  Object.assign(element.style, {
    position: 'absolute',
    width: '1px',
    height: '1px',
    padding: '0',
    margin: '-1px',
    overflow: 'hidden',
    clip: 'rect(0, 0, 0, 0)',
    whiteSpace: 'nowrap',
    border: '0',
  })
  document.body.appendChild(element)
  return element
}

export const prepareAnnouncer = () => {
  if (typeof document === 'undefined') return null
  if (!region || !region.isConnected) {
    region =
      document.querySelector<HTMLElement>('[data-clera-announcer]') ??
      createRegion()
  }
  return region
}

export const announce = (message: string) => {
  const target = prepareAnnouncer()
  if (!target || !message) return
  const node = document.createElement('div')
  node.textContent = message
  target.replaceChildren(node)
  clearTimeout(clearTimer)
  clearTimer = setTimeout(() => target.replaceChildren(), CLEAR_AFTER_MS)
}
