import { act, render, screen } from '@testing-library/react'
import { useRef } from 'react'
import { useInView, type UseInViewOptions } from '..'

type Callback = (entries: { isIntersecting: boolean }[]) => void

const observers: {
  callback: Callback
  options: IntersectionObserverInit
  observe: jest.Mock
  disconnect: jest.Mock
}[] = []

class MockIntersectionObserver {
  callback: Callback
  options: IntersectionObserverInit
  observe = jest.fn()
  disconnect = jest.fn()
  constructor(callback: Callback, options: IntersectionObserverInit) {
    this.callback = callback
    this.options = options
    observers.push(this)
  }
}

const original = global.IntersectionObserver

beforeEach(() => {
  global.IntersectionObserver =
    MockIntersectionObserver as unknown as typeof IntersectionObserver
})

afterEach(() => {
  observers.length = 0
  global.IntersectionObserver = original
})

const Probe = (options: UseInViewOptions) => {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, options)
  return <div ref={ref}>{inView ? 'in' : 'out'}</div>
}

const fire = (isIntersecting: boolean) =>
  act(() => observers[0].callback([{ isIntersecting }]))

describe('hooks/useInView', () => {
  it('follows the element in and out of view by default', () => {
    render(<Probe />)
    expect(screen.getByText('out')).toBeInTheDocument()
    fire(true)
    expect(screen.getByText('in')).toBeInTheDocument()
    fire(false)
    expect(screen.getByText('out')).toBeInTheDocument()
    expect(observers[0].disconnect).not.toHaveBeenCalled()
  })

  it('stops watching after the first entry with once', () => {
    render(<Probe once />)
    fire(true)
    expect(screen.getByText('in')).toBeInTheDocument()
    expect(observers[0].disconnect).toHaveBeenCalled()
  })

  it('passes rootMargin and threshold to the observer', () => {
    render(<Probe rootMargin="-80px" threshold={0.5} />)
    expect(observers[0].options).toEqual({
      rootMargin: '-80px',
      threshold: 0.5,
    })
  })

  it('stays out of view without IntersectionObserver', () => {
    global.IntersectionObserver =
      undefined as unknown as typeof IntersectionObserver
    render(<Probe />)
    expect(screen.getByText('out')).toBeInTheDocument()
  })

  it('disconnects on unmount', () => {
    const { unmount } = render(<Probe />)
    unmount()
    expect(observers[0].disconnect).toHaveBeenCalled()
  })
})
