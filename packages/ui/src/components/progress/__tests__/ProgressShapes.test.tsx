import { act, render, screen } from '@testing-library/react'
import { ProgressBorder, ProgressCircle } from '..'
import { borderPath } from '../traces'

const valueOf = (trace: Element) =>
  trace.querySelector('[data-trace-value]') ??
  trace.querySelectorAll('circle, rect, path')[1]

describe('components/ProgressCircle', () => {
  it('draws the value along a ring with the value in the middle', () => {
    render(<ProgressCircle value={64} size="lg" variant="success" showValue />)
    const bar = screen.getByRole('progressbar')
    expect(bar).toHaveAttribute('aria-valuenow', '64')
    expect(bar).toHaveStyle({ width: '64px', height: '64px' })
    const trace = screen.getByTestId('progress-circle-trace')
    expect(trace).toHaveAttribute('viewBox', '0 0 64 64')
    const value = valueOf(trace)
    expect(value).toHaveAttribute('stroke-dasharray', '64 100')
    expect(value).toHaveAttribute('r', '29')
    expect(value?.getAttribute('class')).toContain(
      'stroke-(--background-color-ds-success-bold)'
    )
    expect(screen.getByText('64%')).toHaveClass('text-ds-label-lg')
  })

  it('spins a short arc while indeterminate and hides the value', () => {
    render(<ProgressCircle value={null} showValue label="Syncing" />)
    const trace = screen.getByTestId('progress-circle-trace')
    expect(trace).toHaveClass('animate-spin')
    expect(valueOf(trace)).toHaveAttribute('stroke-dasharray', '25 100')
    expect(screen.queryByText(/%/)).toBeNull()
    expect(screen.getByRole('progressbar')).toHaveAccessibleName('Syncing')
  })

  it('takes custom thickness, format and center content', () => {
    const { rerender } = render(
      <ProgressCircle
        value={3}
        max={5}
        thickness={8}
        showValue
        formatValue={(v, m) => `${v}/${m}`}
      />
    )
    expect(
      valueOf(screen.getByTestId('progress-circle-trace'))
    ).toHaveAttribute('stroke-width', '8')
    expect(screen.getByText('3/5')).toBeInTheDocument()
    rerender(
      <ProgressCircle value={20}>
        <span data-testid="center" />
      </ProgressCircle>
    )
    expect(screen.getByTestId('center')).toBeInTheDocument()
  })

  it('skips the value at xs and the value stroke at zero', () => {
    render(<ProgressCircle value={0} size="xs" showValue />)
    expect(screen.queryByText('0%')).toBeNull()
    expect(
      screen
        .queryByTestId('progress-circle-trace')
        .querySelector('[data-trace-value]')
    ).toBeNull()
  })
})

describe('components/ProgressBorder', () => {
  const observers: ResizeObserverCallback[] = []

  beforeEach(() => {
    observers.length = 0
    global.ResizeObserver = class {
      constructor(cb: ResizeObserverCallback) {
        observers.push(cb)
      }
      observe() {}
      disconnect() {}
      unobserve() {}
    } as unknown as typeof ResizeObserver
  })

  afterEach(() => {
    delete (global as { ResizeObserver?: unknown }).ResizeObserver
  })

  it('wraps content and follows its corner radius', () => {
    const rect = jest
      .spyOn(Element.prototype, 'getBoundingClientRect')
      .mockReturnValue({ width: 200, height: 100 } as DOMRect)
    render(
      <ProgressBorder value={30} variant="warning">
        <div style={{ borderRadius: '12px' }}>Card</div>
      </ProgressBorder>
    )
    expect(screen.getByText('Card')).toBeInTheDocument()
    expect(screen.getByRole('progressbar')).toHaveAttribute(
      'aria-valuenow',
      '30'
    )
    const trace = screen.getByTestId('progress-border-trace')
    expect(trace).toHaveAttribute('data-radius', '12')
    const value = trace.querySelector('[data-trace-value]')
    expect(value?.tagName).toBe('path')
    expect(value).toHaveAttribute('stroke-dasharray', '30 100')
    expect(value).toHaveAttribute('d', borderPath(200, 100, 12, 1))
    expect(value?.getAttribute('class')).toContain(
      'stroke-(--background-color-ds-warning-bold)'
    )
    rect.mockRestore()
  })

  it('uses a given radius, draws on the edge and runs while indeterminate', () => {
    render(
      <ProgressBorder
        value={null}
        radius={{ tl: 4, tr: 8, br: 4, bl: 8 }}
        placement="center"
        showTrack={false}
      >
        <button type="button">Go</button>
      </ProgressBorder>
    )
    const trace = screen.getByTestId('progress-border-trace')
    expect(trace).toHaveAttribute('data-radius', '4')
    const shapes = trace.querySelectorAll('rect, path')
    expect(shapes).toHaveLength(1)
    expect(shapes[0]).toHaveAttribute('stroke-dasharray', '20 80')
    expect(shapes[0].getAttribute('class')).toContain('ds-progress-trace')
  })

  it('updates the radius when the content resizes', () => {
    const rect = jest
      .spyOn(Element.prototype, 'getBoundingClientRect')
      .mockReturnValue({ width: 100, height: 40 } as DOMRect)
    render(
      <ProgressBorder value={50}>
        <div data-testid="content" style={{ borderRadius: '50%' }} />
      </ProgressBorder>
    )
    expect(screen.getByTestId('progress-border-trace')).toHaveAttribute(
      'data-radius',
      '20'
    )
    screen.getByTestId('content').style.borderRadius = '6px'
    act(() => observers.forEach(cb => cb([], {} as ResizeObserver)))
    expect(screen.getByTestId('progress-border-trace')).toHaveAttribute(
      'data-radius',
      '6'
    )
    rect.mockRestore()
  })
})

describe('borderPath', () => {
  it('starts at the top center and runs clockwise', () => {
    expect(borderPath(100, 40, 8)).toBe(
      'M 50 0 H 92 A 8 8 0 0 1 100 8 V 32 A 8 8 0 0 1 92 40 H 8 A 8 8 0 0 1 0 32 V 8 A 8 8 0 0 1 8 0 Z'
    )
  })

  it('insets the path and clamps radii to half the shorter side', () => {
    expect(borderPath(20, 10, 99, 1)).toBe(
      'M 10 1 H 15 A 4 4 0 0 1 19 5 V 5 A 4 4 0 0 1 15 9 H 5 A 4 4 0 0 1 1 5 V 5 A 4 4 0 0 1 5 1 Z'
    )
  })
})
