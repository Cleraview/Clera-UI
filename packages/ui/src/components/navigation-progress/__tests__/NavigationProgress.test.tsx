import { act, render, renderHook, screen } from '@testing-library/react'
import {
  NavigationProgress,
  navigationProgress,
  useNavigationProgress,
} from '..'

const mockReducedMotion = (reduce: boolean) => {
  window.matchMedia = jest.fn((query: string) => ({
    matches: reduce && query.includes('reduced-motion'),
    media: query,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
  })) as unknown as typeof window.matchMedia
}

const originalMatchMedia = window.matchMedia

const advance = (ms: number) =>
  act(() => {
    jest.advanceTimersByTime(ms)
  })

const bar = () => screen.queryByTestId('navigation-progress')

const clickLink = (href: string) => {
  const link = document.createElement('a')
  link.href = href
  link.textContent = 'Go'
  link.addEventListener('click', event => event.preventDefault())
  document.body.appendChild(link)
  act(() => link.click())
}

beforeEach(() => {
  jest.useFakeTimers()
  mockReducedMotion(false)
})

afterEach(() => {
  act(() => navigationProgress.reset())
  jest.useRealTimers()
  window.matchMedia = originalMatchMedia
  window.history.replaceState(null, '', '/')
  document.body.innerHTML = ''
})

describe('components/NavigationProgress', () => {
  it('stays hidden for navigations faster than the delay', () => {
    render(<NavigationProgress />)
    act(() => {
      navigationProgress.start()
    })
    advance(100)
    act(() => navigationProgress.done())
    advance(1000)
    expect(bar()).not.toBeInTheDocument()
  })

  it('shows after the delay, trickles, then completes and fades out', () => {
    render(<NavigationProgress delay={150} minDuration={0} />)
    act(() => {
      navigationProgress.start()
    })
    advance(150)
    const root = screen.getByRole('progressbar', { name: 'Loading page' })
    expect(root.parentElement).toBe(document.body)
    expect(root).toHaveClass('fixed', 'h-[3px]', 'opacity-100')
    const indicator = screen.getByTestId('navigation-progress-bar')
    const first = Number(indicator.dataset.value)
    advance(1200)
    expect(Number(indicator.dataset.value)).toBeGreaterThan(first)
    expect(Number(indicator.dataset.value)).toBeLessThan(100)

    act(() => navigationProgress.done())
    advance(0)
    expect(indicator.dataset.value).toBe('100')
    advance(200)
    expect(root).toHaveClass('opacity-0')
    advance(300)
    expect(bar()).not.toBeInTheDocument()
  })

  it('stays visible for at least the minimum duration', () => {
    render(<NavigationProgress delay={0} minDuration={500} />)
    act(() => {
      navigationProgress.start()
    })
    advance(0)
    advance(100)
    act(() => navigationProgress.done())
    advance(300)
    expect(
      screen.getByTestId('navigation-progress-bar').dataset.value
    ).not.toBe('100')
    advance(100)
    expect(screen.getByTestId('navigation-progress-bar').dataset.value).toBe(
      '100'
    )
  })

  it('follows the active prop and ignores the shared store', () => {
    const { rerender } = render(<NavigationProgress active={false} delay={0} />)
    act(() => {
      navigationProgress.start()
    })
    advance(50)
    expect(bar()).not.toBeInTheDocument()
    rerender(<NavigationProgress active delay={0} />)
    advance(0)
    expect(bar()).toBeInTheDocument()
  })

  it('starts on an internal link click and finishes when the url changes', () => {
    render(<NavigationProgress delay={0} minDuration={0} />)
    clickLink('/pricing')
    advance(0)
    expect(bar()).toBeInTheDocument()
    act(() => window.history.pushState(null, '', '/pricing'))
    advance(1000)
    expect(bar()).not.toBeInTheDocument()
  })

  it('gives up on a click that never changes the url', () => {
    render(<NavigationProgress delay={0} minDuration={0} timeout={2000} />)
    clickLink('/slow')
    advance(1900)
    expect(bar()).toBeInTheDocument()
    advance(100)
    advance(1000)
    expect(bar()).not.toBeInTheDocument()
  })

  it('ignores link clicks when auto is off', () => {
    render(<NavigationProgress auto={false} delay={0} />)
    clickLink('/pricing')
    advance(100)
    expect(bar()).not.toBeInTheDocument()
  })

  it('renders inline with the absolute strategy and applies variant and size', () => {
    const { container } = render(
      <NavigationProgress
        active
        delay={0}
        strategy="absolute"
        variant="success"
        size="lg"
        label="Loading report"
      />
    )
    advance(0)
    const root = screen.getByRole('progressbar', { name: 'Loading report' })
    expect(container).toContainElement(root)
    expect(root).toHaveClass('absolute', 'h-1')
    expect(screen.getByTestId('navigation-progress-bar')).toHaveClass(
      'bg-ds-success-bold'
    )
  })

  it('shows a full static bar for reduced motion', () => {
    mockReducedMotion(true)
    render(<NavigationProgress active delay={0} />)
    advance(2000)
    expect(screen.getByTestId('navigation-progress-bar').dataset.value).toBe(
      '100'
    )
  })
  it('moves to the bottom and mirrors the glow and spinner', () => {
    render(<NavigationProgress active delay={0} placement="bottom" spinner />)
    advance(0)
    expect(bar()).toHaveClass('bottom-0')
    expect(screen.getByTestId('navigation-progress-glow')).toHaveClass(
      'bottom-0'
    )
    expect(screen.getByTestId('navigation-progress-spinner')).toHaveAttribute(
      'aria-hidden',
      'true'
    )
    expect(screen.getAllByRole('progressbar')).toHaveLength(1)
  })

  it('draws the glow by default and drops it when glow is off', () => {
    const { rerender } = render(<NavigationProgress active delay={0} />)
    advance(0)
    expect(screen.getByTestId('navigation-progress-glow')).toHaveClass(
      'text-(--background-color-ds-primary-bold)'
    )
    expect(
      screen.queryByTestId('navigation-progress-spinner')
    ).not.toBeInTheDocument()
    rerender(<NavigationProgress active delay={0} glow={false} />)
    expect(
      screen.queryByTestId('navigation-progress-glow')
    ).not.toBeInTheDocument()
  })

  it('clears the bar when the page is hidden', () => {
    render(<NavigationProgress delay={0} minDuration={0} />)
    act(() => {
      navigationProgress.start()
    })
    advance(0)
    expect(bar()).toBeInTheDocument()
    act(() => {
      window.dispatchEvent(new Event('pagehide'))
    })
    advance(1000)
    expect(bar()).not.toBeInTheDocument()
    expect(navigationProgress.isActive()).toBe(false)
  })
})

describe('components/useNavigationProgress', () => {
  it('exposes the shared state and controls', () => {
    const { result } = renderHook(() => useNavigationProgress())
    expect(result.current.active).toBe(false)
    act(() => {
      result.current.start()
    })
    expect(result.current.active).toBe(true)
    act(() => result.current.done())
    expect(result.current.active).toBe(false)
  })
})
