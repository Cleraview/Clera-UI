import { act, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ScrollSpy } from '@/components/scroll-spy'
import type {
  ScrollSpyWithItemsProps,
  ScrollSpySlot,
} from '@/components/scroll-spy'

const ITEMS = [
  { id: 'one', label: 'One', children: [{ id: 'two', label: 'Two' }] },
  { id: 'three', label: 'Three' },
]

const renderTicks = (props: Partial<ScrollSpyWithItemsProps> = {}) =>
  render(
    <>
      <ScrollSpy items={ITEMS} variant="ticks" {...props} />
      <h2 id="one">One</h2>
      <h3 id="two">Two</h3>
      <h2 id="three">Three</h2>
      <button type="button">Outside</button>
    </>
  )

const nav = () => screen.getByRole('navigation')
const link = (name: string) => screen.getByRole('link', { name })
const panel = () => nav().querySelector('[data-slot=panel]') as HTMLElement
const ticks = () =>
  Array.from(nav().querySelectorAll<HTMLElement>('[data-slot=tick]'))

const tap = async (target: HTMLElement) =>
  userEvent.pointer([
    { keys: '[TouchA>]', target },
    { keys: '[/TouchA]', target },
  ])

const movePointerTo = (clientY: number) =>
  fireEvent(panel(), new MouseEvent('pointermove', { bubbles: true, clientY }))

const mockReducedMotion = (matches: boolean) => {
  window.matchMedia = jest.fn().mockImplementation(query => ({
    matches,
    media: query,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
  }))
}

beforeEach(() => {
  mockReducedMotion(false)
  window.scrollTo = jest.fn() as never
  jest.spyOn(window, 'requestAnimationFrame').mockImplementation(callback => {
    callback(0)
    return 0
  })
  jest
    .spyOn(HTMLElement.prototype, 'getBoundingClientRect')
    .mockImplementation(function (this: HTMLElement) {
      const tickIndex = Array.from(
        document.querySelectorAll('[data-slot=tick]')
      ).indexOf(this)
      const headingTops: Record<string, number> = { two: 400, three: 800 }
      const top = tickIndex >= 0 ? tickIndex * 28 : (headingTops[this.id] ?? 0)
      return { top, height: 0 } as DOMRect
    })
})

afterEach(() => jest.restoreAllMocks())

describe('components/ScrollSpy ticks', () => {
  it('starts folded and keeps the link names', () => {
    renderTicks()
    expect(nav()).not.toHaveAttribute('data-open')
    expect(screen.getAllByRole('link')).toHaveLength(3)
    expect(link('One')).toHaveAttribute('aria-current', 'location')
    expect(ticks()[0]).toHaveAttribute('data-active')
    expect(ticks()[1]).not.toHaveAttribute('data-active')
  })

  it('is one large tap target until it opens', async () => {
    renderTicks()
    const tapArea = () =>
      document.querySelector<HTMLElement>('[data-slot=tap-area]')
    expect(panel()).toContainElement(tapArea())
    await tap(tapArea() as HTMLElement)
    expect(nav()).toHaveAttribute('data-open')
    expect(tapArea()).toBeNull()
  })

  it('reserves the folded height and keeps a consumer style', () => {
    renderTicks({ style: { color: 'red' } })
    expect(nav().style.getPropertyValue('--ds-scroll-spy-rows')).toBe('3')
    expect(nav().style.color).toBe('red')
  })

  it('opens under the pointer and folds when it leaves', async () => {
    renderTicks()
    await userEvent.hover(panel())
    expect(nav()).toHaveAttribute('data-open')
    expect(link('Two')).toHaveAttribute('data-open')
    await userEvent.unhover(panel())
    expect(nav()).not.toHaveAttribute('data-open')
  })

  it('opens on keyboard focus and folds when focus leaves', async () => {
    renderTicks()
    await userEvent.tab()
    expect(link('One')).toHaveFocus()
    expect(nav()).toHaveAttribute('data-open')
    act(() => screen.getByRole('button').focus())
    expect(nav()).not.toHaveAttribute('data-open')
  })

  it('folds on Escape', async () => {
    renderTicks()
    await userEvent.hover(panel())
    await userEvent.keyboard('{Escape}')
    expect(nav()).not.toHaveAttribute('data-open')
  })

  it('opens on the first tap and goes to the section on the second', async () => {
    renderTicks()
    await tap(link('Three'))
    expect(nav()).toHaveAttribute('data-open')
    expect(window.scrollTo).not.toHaveBeenCalled()
    await tap(link('Three'))
    expect(window.scrollTo).toHaveBeenCalled()
    expect(nav()).not.toHaveAttribute('data-open')
  })

  it('folds on a tap outside', async () => {
    renderTicks()
    await tap(link('Three'))
    await tap(screen.getByRole('button'))
    expect(nav()).not.toHaveAttribute('data-open')
  })

  it('grows the ticks near the pointer and resets them', () => {
    renderTicks()
    const near = () =>
      ticks().map(tick =>
        Number(tick.style.getPropertyValue('--ds-scroll-spy-near'))
      )
    movePointerTo(28)
    const [above, under, below] = near()
    expect(under).toBe(1)
    expect(above).toBeGreaterThan(0)
    expect(above).toBeLessThan(under)
    expect(below).toBe(above)
    fireEvent.pointerLeave(panel())
    expect(near()).toEqual([0, 0, 0])
  })

  it('does not grow the ticks with reduced motion', () => {
    mockReducedMotion(true)
    renderTicks()
    movePointerTo(28)
    expect(ticks()[1].style.getPropertyValue('--ds-scroll-spy-near')).toBe('')
  })

  it.each<[ScrollSpySlot, number]>([
    ['panel', 1],
    ['title', 1],
    ['list', 2],
    ['item', 3],
    ['link', 3],
    ['label', 3],
    ['tick', 3],
  ])('puts classNames.%s on every matching part', (slot, count) => {
    const { container } = renderTicks({
      title: 'Contents',
      classNames: { [slot]: 'custom-part' },
    })
    const parts = container.querySelectorAll('.custom-part')
    expect(parts).toHaveLength(count)
    parts.forEach(part => expect(part).toHaveAttribute('data-slot', slot))
  })

  it('lets an item style its own label and tick', () => {
    renderTicks({
      items: [
        {
          id: 'one',
          label: 'One',
          classNames: {
            label: 'own-label',
            tick: 'data-active:bg-ds-info-bold',
          },
        },
        { id: 'three', label: 'Three' },
      ],
    })
    expect(nav().querySelectorAll('.own-label')).toHaveLength(1)
    expect(ticks()[0]).not.toHaveClass('data-active:bg-ds-selected-bold')
    expect(ticks()[1]).toHaveClass('data-active:bg-ds-selected-bold')
  })

  it('lets consumer classes replace each state style', () => {
    renderTicks({
      title: 'Contents',
      classNames: {
        panel: 'data-open:bg-ds-info-bold data-open:shadow-none',
        title: 'data-open:h-9',
        link: 'data-open:min-h-9 aria-[current=location]:text-ds-info',
        label: 'data-open:me-6',
        tick: 'w-6 bg-ds-info-bold data-active:w-10 data-active:bg-ds-info-bold',
      },
    })
    expect(panel()).not.toHaveClass('data-open:bg-ds-elevation-surface')
    expect(panel().className).not.toContain('shadow-[')
    expect(screen.getByText('Contents')).not.toHaveClass('data-open:h-7')
    expect(link('One')).not.toHaveClass('data-open:min-h-7')
    expect(link('One')).not.toHaveClass(
      'aria-[current=location]:text-ds-selected'
    )
    expect(link('One').querySelector('[data-slot=label]')).not.toHaveClass(
      'data-open:me-3'
    )
    expect(ticks()[0]).not.toHaveClass('data-active:bg-ds-selected-bold')
    expect(ticks()[0].className).not.toContain('--ds-scroll-spy-near,0)*1rem')
    expect(ticks()[0].className).not.toContain('--ds-scroll-spy-near,0)*0.5rem')
    expect(ticks()[0].className).not.toContain('color-mix')
  })
})
