import { act, render, screen } from '@testing-library/react'
import { observeResize, useElementSize } from '..'

type Listener = () => void

const observers: { callback: Listener; disconnect: jest.Mock }[] = []

class MockResizeObserver {
  callback: Listener
  disconnect = jest.fn()
  observe = jest.fn()
  constructor(callback: Listener) {
    this.callback = callback
    observers.push(this)
  }
}

const originalResizeObserver = global.ResizeObserver

afterEach(() => {
  observers.length = 0
  global.ResizeObserver = originalResizeObserver
})

describe('hooks/observeResize', () => {
  it('calls back on resize and disconnects on cleanup', () => {
    global.ResizeObserver =
      MockResizeObserver as unknown as typeof ResizeObserver
    const onResize = jest.fn()
    const stop = observeResize(document.createElement('div'), onResize)
    observers[0].callback()
    expect(onResize).toHaveBeenCalledTimes(1)
    stop()
    expect(observers[0].disconnect).toHaveBeenCalled()
  })

  it('is a no-op without ResizeObserver', () => {
    global.ResizeObserver = undefined as unknown as typeof ResizeObserver
    const stop = observeResize(document.createElement('div'), jest.fn())
    expect(() => stop()).not.toThrow()
  })
})

describe('hooks/useElementSize', () => {
  it('tracks the element size and updates on resize', () => {
    global.ResizeObserver =
      MockResizeObserver as unknown as typeof ResizeObserver
    let rect = { width: 120, height: 40 }
    const Probe = () => {
      const [ref, size] = useElementSize<HTMLDivElement>()
      return (
        <div ref={ref} data-testid="probe">
          {size.width}x{size.height}
        </div>
      )
    }
    jest
      .spyOn(HTMLElement.prototype, 'getBoundingClientRect')
      .mockImplementation(() => rect as DOMRect)
    render(<Probe />)
    expect(screen.getByTestId('probe')).toHaveTextContent('120x40')
    rect = { width: 200, height: 60 }
    act(() => observers[0].callback())
    expect(screen.getByTestId('probe')).toHaveTextContent('200x60')
    jest.restoreAllMocks()
  })
})
