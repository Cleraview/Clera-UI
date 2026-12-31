import { createRef } from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import { ScrollSpy } from '@/components/scroll-spy'
import type { ScrollSpySlot } from '@/components/scroll-spy'

const ITEMS = [
  { id: 'one', label: 'One', children: [{ id: 'two', label: 'Two' }] },
  { id: 'three', label: 'Three' },
]

const renderPage = (props = {}) =>
  render(
    <>
      <ScrollSpy items={ITEMS} {...props} />
      <h2 id="one">One</h2>
      <h3 id="two">Two</h3>
      <h2 id="three">Three</h2>
    </>
  )

beforeEach(() => {
  window.scrollTo = jest.fn() as never
  window.history.replaceState(null, '', '/')
  document.querySelectorAll('h2,h3').forEach(heading => heading.remove())
  jest
    .spyOn(HTMLElement.prototype, 'getBoundingClientRect')
    .mockImplementation(function (this: HTMLElement) {
      const tops: Record<string, number> = { one: 0, two: 400, three: 800 }
      return { top: tops[this.id] ?? 0, height: 20 } as DOMRect
    })
})

afterEach(() => jest.restoreAllMocks())

describe('components/ScrollSpy', () => {
  it('renders nested links in a named nav and marks the current one', () => {
    renderPage()
    expect(
      screen.getByRole('navigation', { name: 'On this page' })
    ).toBeInTheDocument()
    expect(screen.getAllByRole('link')).toHaveLength(3)
    expect(screen.getByRole('link', { name: 'One' })).toHaveAttribute(
      'aria-current',
      'location'
    )
    expect(screen.getByRole('link', { name: 'Two' })).not.toHaveAttribute(
      'aria-current'
    )
  })

  it('takes its name from a visible title', () => {
    renderPage({ title: 'Contents' })
    expect(
      screen.getByRole('navigation', { name: 'Contents' })
    ).toBeInTheDocument()
  })

  it('goes to the section, updates the address and reports it', () => {
    const onActiveChange = jest.fn()
    renderPage({ onActiveChange })
    fireEvent.click(screen.getByRole('link', { name: 'Three' }))
    expect(window.scrollTo).toHaveBeenCalledWith({
      top: 800,
      behavior: 'smooth',
    })
    expect(window.location.hash).toBe('#three')
    expect(screen.getByRole('link', { name: 'Three' })).toHaveAttribute(
      'aria-current',
      'location'
    )
    expect(screen.getByRole('heading', { name: 'Three' })).toHaveFocus()
    expect(onActiveChange).toHaveBeenLastCalledWith('three')
  })

  it('leaves clicks with a modifier key to the browser', () => {
    renderPage()
    fireEvent.click(screen.getByRole('link', { name: 'Three' }), {
      metaKey: true,
    })
    expect(window.scrollTo).not.toHaveBeenCalled()
  })

  it('shows the marker only in the line variant', () => {
    const { container, unmount } = renderPage()
    expect(container.querySelector('[data-slot=indicator]')).toHaveAttribute(
      'aria-hidden'
    )
    unmount()
    const plain = renderPage({ variant: 'plain' })
    expect(plain.container.querySelector('[data-slot=indicator]')).toBeNull()
  })

  it.each<[ScrollSpySlot, number]>([
    ['title', 1],
    ['list', 2],
    ['item', 3],
    ['link', 3],
    ['indicator', 1],
  ])('puts classNames.%s on every matching part', (slot, count) => {
    const { container } = renderPage({
      title: 'Contents',
      classNames: { [slot]: 'custom-part' },
    })
    const parts = container.querySelectorAll('.custom-part')
    expect(parts).toHaveLength(count)
    parts.forEach(part => expect(part).toHaveAttribute('data-slot', slot))
  })

  it('lets consumer classes replace the built-in ones', () => {
    const { container } = renderPage({
      className: 'ps-0 border-s-0',
      classNames: {
        link: 'hover:text-ds-info aria-[current=location]:text-ds-info',
        indicator: 'w-1 bg-ds-info-bold',
      },
    })
    expect(screen.getByRole('navigation')).not.toHaveClass('ps-space-md')
    const link = screen.getByRole('link', { name: 'One' })
    expect(link).not.toHaveClass('hover:text-ds-default')
    expect(link).not.toHaveClass('aria-[current=location]:text-ds-selected')
    expect(container.querySelector('[data-slot=indicator]')).not.toHaveClass(
      'bg-ds-selected-bold'
    )
  })

  it('lets an item style its own parts and the marker', () => {
    const ownClasses = {
      item: 'own-item',
      link: 'aria-[current=location]:text-ds-success',
      indicator: 'bg-ds-success-bold duration-500',
    }
    const { container } = renderPage({
      items: [
        { id: 'one', label: 'One', classNames: ownClasses },
        { id: 'three', label: 'Three' },
      ],
      classNames: {
        link: 'aria-[current=location]:text-ds-info',
        indicator: 'bg-ds-info-bold',
      },
    })
    const marker = container.querySelector('[data-slot=indicator]')
    expect(container.querySelectorAll('.own-item')).toHaveLength(1)
    expect(screen.getByRole('link', { name: 'One' })).not.toHaveClass(
      'aria-[current=location]:text-ds-info'
    )
    expect(marker).toHaveClass('bg-ds-success-bold', 'duration-500')
    expect(marker).not.toHaveClass('bg-ds-info-bold')
    expect(marker).not.toHaveClass('duration-200')
    fireEvent.click(screen.getByRole('link', { name: 'Three' }))
    expect(marker).toHaveClass('bg-ds-info-bold')
    expect(marker).not.toHaveClass('bg-ds-success-bold')
  })

  it('passes a ref and attributes to the nav', () => {
    const ref = createRef<HTMLElement>()
    renderPage({ ref, id: 'toc' })
    expect(ref.current).toBe(screen.getByRole('navigation'))
    expect(ref.current).toHaveAttribute('id', 'toc')
  })
})
