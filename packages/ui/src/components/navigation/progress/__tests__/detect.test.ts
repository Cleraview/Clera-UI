import { isNavigationClick, watchUrl } from '../detect'

const clickOn = (
  attrs: Record<string, string>,
  init: MouseEventInit = {}
): MouseEvent => {
  const link = document.createElement('a')
  Object.entries(attrs).forEach(([key, val]) => link.setAttribute(key, val))
  const inner = document.createElement('span')
  link.appendChild(inner)
  document.body.appendChild(link)
  const event = new MouseEvent('click', { bubbles: true, button: 0, ...init })
  Object.defineProperty(event, 'target', { value: inner })
  return event
}

afterEach(() => {
  document.body.innerHTML = ''
  window.history.replaceState(null, '', '/')
})

describe('navigation-progress/isNavigationClick', () => {
  it('accepts a plain click on an internal link to another page', () => {
    expect(isNavigationClick(clickOn({ href: '/docs' }), window.location)).toBe(
      true
    )
    expect(
      isNavigationClick(clickOn({ href: '/?page=2' }), window.location)
    ).toBe(true)
  })

  it.each([
    ['a modifier key', { href: '/docs' }, { metaKey: true }],
    ['a middle click', { href: '/docs' }, { button: 1 }],
    ['a new tab target', { href: '/docs', target: '_blank' }, {}],
    ['a download link', { href: '/file.pdf', download: '' }, {}],
    ['an external origin', { href: 'https://example.com/docs' }, {}],
    ['a mailto link', { href: 'mailto:team@example.com' }, {}],
    ['the same page', { href: '/' }, {}],
    ['a hash on the same page', { href: '/#section' }, {}],
  ])('ignores %s', (_, attrs, init) => {
    expect(isNavigationClick(clickOn(attrs, init), window.location)).toBe(false)
  })

  it('ignores clicks outside links', () => {
    const event = new MouseEvent('click', { button: 0 })
    Object.defineProperty(event, 'target', { value: document.body })
    expect(isNavigationClick(event, window.location)).toBe(false)
  })
})

describe('navigation-progress/watchUrl', () => {
  it('reports url changes from push, replace and popstate', async () => {
    const original = window.history.pushState
    const listener = jest.fn()
    const stop = watchUrl(listener)
    window.history.pushState(null, '', '/one')
    window.history.replaceState(null, '', '/two')
    window.dispatchEvent(new PopStateEvent('popstate'))
    await Promise.resolve()
    expect(listener).toHaveBeenCalledTimes(3)
    stop()
    expect(window.history.pushState).toBe(original)
  })

  it('waits for the current task before reporting history calls', async () => {
    const listener = jest.fn()
    const stop = watchUrl(listener)
    window.history.pushState(null, '', '/later')
    expect(listener).not.toHaveBeenCalled()
    await Promise.resolve()
    expect(listener).toHaveBeenCalledTimes(1)
    stop()
  })

  it('ignores history calls that keep the same url', async () => {
    const listener = jest.fn()
    const stop = watchUrl(listener)
    window.history.replaceState({ scroll: 10 }, '', window.location.href)
    await Promise.resolve()
    expect(listener).not.toHaveBeenCalled()
    stop()
  })

  it('keeps the patch while another watcher is still listening', async () => {
    const original = window.history.pushState
    const first = jest.fn()
    const second = jest.fn()
    const stopFirst = watchUrl(first)
    const stopSecond = watchUrl(second)
    stopFirst()
    window.history.pushState(null, '', '/three')
    await Promise.resolve()
    expect(first).not.toHaveBeenCalled()
    expect(second).toHaveBeenCalledTimes(1)
    stopSecond()
    expect(window.history.pushState).toBe(original)
  })
})
