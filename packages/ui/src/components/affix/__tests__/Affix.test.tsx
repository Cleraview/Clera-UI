import { createRef } from 'react'
import { act, fireEvent, render, screen } from '@testing-library/react'
import { Affix } from '@/components/affix'
import type { AffixProps } from '@/components/affix'

const setGeometry = (element: HTMLElement, top: number, height: number) => {
  element.getBoundingClientRect = () =>
    ({ top, bottom: top + height, height }) as DOMRect
}

const setScroller = (scrollTop: number) => {
  const scroller = screen.getByTestId('scroller')
  setGeometry(scroller, 100, 300)
  Object.defineProperties(scroller, {
    scrollTop: { value: scrollTop, configurable: true },
    clientHeight: { value: 300, configurable: true },
    scrollHeight: { value: 900, configurable: true },
  })
  return scroller
}

const scrollTo = (scrollTop: number, affixTop: number) => {
  const scroller = setScroller(scrollTop)
  setGeometry(screen.getByTestId('affix'), affixTop, 40)
  act(() => {
    fireEvent.scroll(scroller)
    jest.advanceTimersByTime(20)
  })
}

const tree = (props: AffixProps = {}) => (
  <div data-testid="scroller" style={{ overflowY: 'auto' }}>
    <Affix data-testid="affix" {...props}>
      <button type="button">Save</button>
    </Affix>
  </div>
)

beforeEach(() => jest.useFakeTimers())
afterEach(() => jest.useRealTimers())

describe('components/Affix', () => {
  it('sticks to the top with no offset by default', () => {
    render(tree())
    const affix = screen.getByTestId('affix')
    expect(affix).toHaveClass('sticky', 'top-(--ds-affix-offset)', 'z-10')
    expect(affix.style.getPropertyValue('--ds-affix-offset')).toBe('0px')
    expect(affix).not.toHaveAttribute('data-stuck')
  })

  it('sticks to the bottom with an offset', () => {
    render(tree({ side: 'bottom', offset: 16 }))
    const affix = screen.getByTestId('affix')
    expect(affix).toHaveClass('sticky', 'bottom-(--ds-affix-offset)')
    expect(affix.style.getPropertyValue('--ds-affix-offset')).toBe('16px')
  })

  it('marks itself and reports when it gets stuck and unstuck', () => {
    const onStuckChange = jest.fn()
    render(tree({ onStuckChange }))
    const affix = screen.getByTestId('affix')
    expect(onStuckChange).not.toHaveBeenCalled()

    scrollTo(10, 200)
    expect(affix).not.toHaveAttribute('data-stuck')

    scrollTo(110, 100)
    expect(affix).toHaveAttribute('data-stuck')

    scrollTo(300, 100)
    scrollTo(0, 200)
    expect(affix).not.toHaveAttribute('data-stuck')
    expect(onStuckChange.mock.calls).toEqual([[true], [false]])
  })

  it('follows a side that changes', () => {
    const { rerender } = render(tree())
    scrollTo(110, 100)
    expect(screen.getByTestId('affix')).toHaveAttribute('data-stuck')
    rerender(tree({ side: 'bottom' }))
    expect(screen.getByTestId('affix')).not.toHaveAttribute('data-stuck')
    scrollTo(110, 360)
    expect(screen.getByTestId('affix')).toHaveAttribute('data-stuck')
  })

  it('scrolls away as normal when disabled', () => {
    const onStuckChange = jest.fn()
    const { rerender } = render(tree({ onStuckChange }))
    scrollTo(110, 100)
    rerender(tree({ onStuckChange, disabled: true }))
    const affix = screen.getByTestId('affix')
    expect(affix).not.toHaveClass('sticky')
    expect(affix).not.toHaveAttribute('data-stuck')
    expect(onStuckChange.mock.calls).toEqual([[true], [false]])
    scrollTo(120, 100)
    expect(affix).not.toHaveAttribute('data-stuck')
  })

  it('stops listening after it is removed', () => {
    const onStuckChange = jest.fn()
    const { unmount } = render(tree({ onStuckChange }))
    unmount()
    fireEvent.scroll(document)
    jest.advanceTimersByTime(20)
    expect(onStuckChange).not.toHaveBeenCalled()
  })

  it('lets className replace the offset and the layer', () => {
    render(tree({ className: 'top-20 z-50 shadow-lg' }))
    const affix = screen.getByTestId('affix')
    expect(affix).toHaveClass('sticky', 'top-20', 'z-50', 'shadow-lg')
    expect(affix).not.toHaveClass('z-10')
    expect(affix).not.toHaveClass('top-(--ds-affix-offset)')
  })

  it('forwards the ref, style and extra attributes', () => {
    const ref = createRef<HTMLDivElement>()
    render(
      <Affix ref={ref} id="actions" style={{ width: 200 }} data-testid="affix">
        Save
      </Affix>
    )
    expect(ref.current).toBe(screen.getByTestId('affix'))
    expect(ref.current).toHaveAttribute('id', 'actions')
    expect(ref.current).toHaveStyle({ width: '200px' })
  })
})
