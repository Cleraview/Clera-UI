import { act, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ScrollSpy } from '@/components/scroll-spy'
import type {
  ScrollSpyWithItemsProps,
  ScrollSpySlot,
} from '@/components/scroll-spy'

const ITEMS = [
  {
    id: 'one',
    label: 'One',
    classNames: { indicator: 'bg-ds-info-bold' },
    children: [{ id: 'two', label: 'Two' }],
  },
  { id: 'three', label: 'Three' },
]
const LINK_TOPS: Record<string, number> = {
  '#one': 0,
  '#two': 36,
  '#three': 72,
}
const headingTops: Record<string, number> = {}

const renderSpy = (props: Partial<ScrollSpyWithItemsProps>) =>
  render(
    <>
      <ScrollSpy items={ITEMS} {...props} />
      <h2 id="one">One</h2>
      <h3 id="two">Two</h3>
      <h2 id="three">Three</h2>
    </>
  )

const nav = () => screen.getByRole('navigation')
const part = (slot: ScrollSpySlot) =>
  nav().querySelector(`[data-slot=${slot}]`) as HTMLElement
const markerHeight = () =>
  part('indicator').style.getPropertyValue('--ds-scroll-spy-height')
const labelOf = (name: string) =>
  screen.getByRole('link', { name }).querySelector('[data-slot=label]')

const scrollHeadings = (one: number, two: number, three: number) => {
  Object.assign(headingTops, { one, two, three })
  act(() => {
    document.dispatchEvent(new Event('scroll'))
  })
}

beforeEach(() => {
  Object.assign(headingTops, { one: 0, two: 400, three: 800 })
  window.scrollTo = jest.fn() as never
  jest.spyOn(window, 'requestAnimationFrame').mockImplementation(callback => {
    callback(0)
    return 0
  })
  jest
    .spyOn(HTMLElement.prototype, 'getBoundingClientRect')
    .mockImplementation(function (this: HTMLElement) {
      const linkTop = LINK_TOPS[this.getAttribute('href') ?? '']
      const top = linkTop ?? headingTops[this.id] ?? 0
      return { top, left: top * 2, height: 24, width: 50 } as DOMRect
    })
})

afterEach(() => jest.restoreAllMocks())

describe('components/ScrollSpy variants', () => {
  it('fills the progress line on the way to the next section', () => {
    renderSpy({ variant: 'progress' })
    expect(markerHeight()).toBe('24px')
    scrollHeadings(-200, 200, 600)
    expect(markerHeight()).toBe('42px')
  })

  it('stretches the dot, then takes the class of the next section', () => {
    renderSpy({ variant: 'dots' })
    expect(part('indicator')).toHaveClass('bg-ds-info-bold')
    scrollHeadings(-330, 70, 470)
    expect(parseFloat(markerHeight())).toBeGreaterThan(0)
    expect(part('indicator')).not.toHaveClass('bg-ds-info-bold')
    expect(part('indicator')).toHaveClass('bg-ds-selected-bold')
  })

  it('keeps every dot and the marker the same size', () => {
    jest.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockReturnValue(16)
    renderSpy({ variant: 'dots', classNames: { dot: 'size-4' } })
    nav()
      .querySelectorAll('[data-slot=dot]')
      .forEach(dot => expect(dot).toHaveClass('size-4'))
    expect(
      part('indicator').style.getPropertyValue('--ds-scroll-spy-size')
    ).toBe('16px')
    expect(markerHeight()).toBe('16px')
  })

  it('names every dot and shows the name on hover', async () => {
    renderSpy({ variant: 'dots' })
    const link = screen.getByRole('link', { name: 'Three' })
    expect(labelOf('Three')).not.toHaveAttribute('data-open')
    await userEvent.hover(link)
    expect(labelOf('Three')).toHaveAttribute('data-open')
    expect(labelOf('One')).not.toHaveAttribute('data-open')
    await userEvent.keyboard('{Escape}')
    expect(labelOf('Three')).not.toHaveAttribute('data-open')
  })

  it('shows the name of a dot on keyboard focus', async () => {
    renderSpy({ variant: 'dots' })
    await userEvent.tab()
    expect(labelOf('One')).toHaveAttribute('data-open')
    await userEvent.tab()
    expect(labelOf('One')).not.toHaveAttribute('data-open')
    expect(labelOf('Two')).toHaveAttribute('data-open')
  })

  it('moves the bar marker sideways and keeps the link in view', () => {
    renderSpy({ variant: 'bar' })
    Object.defineProperty(nav(), 'scrollWidth', { value: 400 })
    Object.defineProperty(nav(), 'clientWidth', { value: 100 })
    nav().scrollTo = jest.fn() as never
    fireEvent.click(screen.getByRole('link', { name: 'Three' }))
    const { style } = part('indicator')
    expect(style.getPropertyValue('--ds-scroll-spy-left')).toBe('144px')
    expect(style.getPropertyValue('--ds-scroll-spy-width')).toBe('50px')
    expect(nav().scrollTo).toHaveBeenCalledWith({ left: 144 - 50 + 25 })
  })

  it('slides the pill behind the current link', () => {
    renderSpy({ variant: 'pill' })
    fireEvent.click(screen.getByRole('link', { name: 'Two' }))
    expect(
      part('indicator').style.getPropertyValue('--ds-scroll-spy-top')
    ).toBe('36px')
  })

  it.each<[ScrollSpySlot, number]>([
    ['title', 1],
    ['list', 2],
    ['item', 3],
    ['link', 3],
    ['label', 3],
    ['dot', 3],
    ['indicator', 1],
  ])('puts classNames.%s on every matching part of the dots', (slot, count) => {
    const { container } = renderSpy({
      variant: 'dots',
      title: 'Contents',
      classNames: { [slot]: 'custom-part' },
    })
    const parts = container.querySelectorAll('.custom-part')
    expect(parts).toHaveLength(count)
    parts.forEach(match => expect(match).toHaveAttribute('data-slot', slot))
  })

  it.each(['pill', 'progress', 'bar', 'dots'] as const)(
    'lets consumer classes replace the built-in ones in %s',
    variant => {
      renderSpy({
        variant,
        items: [{ id: 'three', label: 'Three' }],
        classNames: {
          link: 'rounded-none',
          indicator: 'bg-ds-info-bold',
          label: 'bg-ds-info-bold data-open:opacity-90',
          dot: 'size-4 bg-ds-info-bold',
        },
      })
      const link = screen.getByRole('link', { name: 'Three' })
      expect(link).not.toHaveClass('rounded-sm')
      expect(link).not.toHaveClass('rounded-md')
      expect(link).not.toHaveClass('rounded-full')
      expect(part('indicator')).not.toHaveClass('bg-ds-selected')
      expect(part('indicator')).not.toHaveClass('bg-ds-selected-bold')
      if (variant !== 'dots') return
      expect(part('label')).not.toHaveClass('bg-ds-neutral-bold')
      expect(part('label')).not.toHaveClass('data-open:opacity-100')
      expect(part('dot')).not.toHaveClass('size-3')
      expect(part('dot').className).not.toContain('--border-color-ds-input')
    }
  )
})
