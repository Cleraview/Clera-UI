import { act, fireEvent, render, screen } from '@testing-library/react'
import { RotatingText } from '..'

const words = ['fast.', 'themed.', 'accessible.']

const setReducedMotion = (reduced: boolean) => {
  window.matchMedia = jest.fn((query: string) => ({
    matches: reduced && query.includes('reduce'),
    media: query,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
  })) as unknown as typeof window.matchMedia
}

const originalMatchMedia = window.matchMedia
const word = () => screen.getByTestId('rotating-text-word').textContent

beforeEach(() => {
  jest.useFakeTimers()
  setReducedMotion(false)
})

afterEach(() => {
  jest.useRealTimers()
  window.matchMedia = originalMatchMedia
})

describe('components/RotatingText', () => {
  it('rolls through the words and stops on the last one', () => {
    render(<RotatingText words={words} interval={1000} />)
    expect(word()).toBe('fast.')
    act(() => jest.advanceTimersByTime(1000))
    expect(word()).toBe('themed.')
    expect(screen.getByTestId('rotating-text-word')).toHaveAttribute(
      'data-roll',
      'in'
    )
    expect(screen.getByTestId('rotating-text-leaving')).toHaveTextContent(
      'fast.'
    )
    act(() => jest.advanceTimersByTime(1000))
    expect(word()).toBe('accessible.')
    act(() => jest.advanceTimersByTime(5000))
    expect(word()).toBe('accessible.')
  })

  it('drops the leaving word once its animation ends', () => {
    render(<RotatingText words={words} interval={1000} />)
    act(() => jest.advanceTimersByTime(1000))
    fireEvent.animationEnd(screen.getByTestId('rotating-text-leaving'))
    expect(screen.queryByTestId('rotating-text-leaving')).toBeNull()
  })

  it('starts over after the last word with loop', () => {
    render(<RotatingText words={words} interval={1000} loop />)
    for (let step = 0; step < 3; step += 1) {
      act(() => jest.advanceTimersByTime(1000))
    }
    expect(word()).toBe('fast.')
  })

  it('holds the current word while paused', () => {
    const { rerender } = render(
      <RotatingText words={words} interval={1000} playing={false} />
    )
    act(() => jest.advanceTimersByTime(3000))
    expect(word()).toBe('fast.')
    rerender(<RotatingText words={words} interval={1000} />)
    act(() => jest.advanceTimersByTime(1000))
    expect(word()).toBe('themed.')
  })

  it('shows the last word without motion when reduced motion is on', () => {
    setReducedMotion(true)
    render(<RotatingText words={words} interval={1000} />)
    expect(word()).toBe('accessible.')
    expect(screen.getByTestId('rotating-text-word')).not.toHaveAttribute(
      'data-roll'
    )
    act(() => jest.advanceTimersByTime(3000))
    expect(screen.queryByTestId('rotating-text-leaving')).toBeNull()
  })

  it('gives screen readers one stable phrase', () => {
    const { container } = render(
      <RotatingText words={words} label="accessible" />
    )
    expect(
      screen.getByText('accessible', { selector: '.sr-only' })
    ).toBeInTheDocument()
    expect(container.querySelector('[aria-hidden="true"]')).toContainElement(
      screen.getByTestId('rotating-text-word')
    )
  })

  it('defaults the screen reader text to the last word', () => {
    render(<RotatingText words={words} />)
    expect(
      screen.getByText('accessible.', { selector: '.sr-only' })
    ).toBeInTheDocument()
  })

  it('reserves the width of the longest word', () => {
    const { container } = render(<RotatingText words={words} />)
    const sizers = container.querySelectorAll('.invisible')
    expect([...sizers].map(node => node.textContent)).toEqual(words)
  })

  it('passes the roll duration to the animation', () => {
    render(<RotatingText words={words} duration={900} />)
    expect(screen.getByTestId('rotating-text')).toHaveStyle({
      '--ds-slot-duration': '900ms',
    })
  })

  it('sizes the track to the current word with fit', () => {
    const rect = jest
      .spyOn(HTMLElement.prototype, 'getBoundingClientRect')
      .mockImplementation(function (this: HTMLElement) {
        return { width: (this.textContent ?? '').length * 10 } as DOMRect
      })
    render(<RotatingText words={words} interval={1000} fit />)
    expect(screen.getByTestId('rotating-text-track')).toHaveStyle({
      width: '50px',
    })
    act(() => jest.advanceTimersByTime(1000))
    expect(screen.getByTestId('rotating-text-track')).toHaveStyle({
      width: '70px',
    })
    rect.mockRestore()
  })

  it('centers each word in the reserved width', () => {
    render(<RotatingText words={words} align="center" />)
    expect(screen.getByTestId('rotating-text-track')).toHaveClass(
      'justify-items-center'
    )
  })
})
