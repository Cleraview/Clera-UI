import { act, fireEvent, render, screen } from '@testing-library/react'
import { TableOfContents } from '../TableOfContents'

const IDS = Array.from({ length: 30 }, (_, index) => `section-${index}`)

const rect = (top: number, height = 20) =>
  ({
    top,
    bottom: top + height,
    height,
    left: 0,
    right: 0,
    width: 0,
    x: 0,
    y: top,
    toJSON: () => ({}),
  }) as DOMRect

const setup = () => {
  document.body.innerHTML = ''
  const headingTops = new Map<string, number>()
  IDS.forEach((id, index) => {
    const heading = document.createElement('h2')
    heading.id = id
    headingTops.set(id, 200 + index * 400)
    heading.getBoundingClientRect = () => rect(headingTops.get(id) ?? 0)
    document.body.appendChild(heading)
  })

  render(<TableOfContents items={IDS.map(id => ({ id, label: id }))} />)

  const nav = screen.getByRole('navigation', { name: 'Contents' })
  Object.defineProperty(nav, 'clientHeight', { value: 200 })
  Object.defineProperty(nav, 'scrollHeight', { value: 1000 })
  nav.scrollTop = 0
  nav.getBoundingClientRect = () => rect(0, 200)
  nav.scrollTo = jest.fn() as never
  nav.querySelectorAll<HTMLAnchorElement>('a').forEach((link, index) => {
    link.getBoundingClientRect = () => rect(40 + index * 30 - nav.scrollTop)
  })

  const scrollPageTo = (id: string) => {
    const offset = headingTops.get(id) ?? 0
    headingTops.forEach((top, key) => headingTops.set(key, top - offset))
    act(() => {
      document.dispatchEvent(new Event('scroll'))
    })
  }

  return { nav, scrollPageTo }
}

beforeEach(() => {
  Object.defineProperty(document.documentElement, 'scrollHeight', {
    configurable: true,
    value: 20000,
  })
  jest.spyOn(window, 'requestAnimationFrame').mockImplementation(callback => {
    callback(0)
    return 0
  })
})

afterEach(() => {
  jest.restoreAllMocks()
})

describe('blocks/TableOfContents', () => {
  it('scrolls the list to the active link when it leaves the visible area', () => {
    const { nav, scrollPageTo } = setup()

    scrollPageTo('section-20')

    expect(screen.getByRole('link', { name: 'section-20' })).toHaveAttribute(
      'aria-current',
      'location'
    )
    expect(nav.scrollTo).toHaveBeenLastCalledWith({
      top: 40 + 20 * 30 - 100 + 10,
    })
  })

  it('leaves the list alone while the active link is visible', () => {
    const { nav, scrollPageTo } = setup()

    scrollPageTo('section-2')

    expect(screen.getByRole('link', { name: 'section-2' })).toHaveAttribute(
      'aria-current',
      'location'
    )
    expect(nav.scrollTo).not.toHaveBeenCalled()
  })
  it('shares the clicked heading in the address', () => {
    window.scrollTo = jest.fn() as never
    setup()

    fireEvent.click(screen.getByRole('link', { name: 'section-4' }))

    expect(window.location.hash).toBe('#section-4')
    expect(screen.getByRole('link', { name: 'section-4' })).toHaveAttribute(
      'aria-current',
      'location'
    )
  })
})
