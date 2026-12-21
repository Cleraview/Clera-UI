import { act, fireEvent, render, screen } from '@testing-library/react'
import { Animate, AnimatedNumber, Burst } from '..'

beforeEach(() => jest.useFakeTimers())
afterEach(() => jest.useRealTimers())

describe('components/Animate', () => {
  it('renders the preset classes and the enter state', () => {
    render(
      <Animate preset="slide-up" data-testid="animate">
        Hello
      </Animate>
    )
    const node = screen.getByTestId('animate')
    expect(node).toHaveAttribute('data-state', 'entering')
    expect(node.className).toContain(
      'data-[state=entering]:animate-ds-slide-in'
    )
    expect(node.className).toContain('[--ds-motion-y:8px]')
  })

  it('spins for as long as it is shown and fades out on exit', () => {
    const { rerender } = render(
      <Animate preset="spin" data-testid="animate">
        Hello
      </Animate>
    )
    const node = screen.getByTestId('animate')
    expect(node.className).toContain('animate-spin')
    expect(node.className).toContain('motion-reduce:animate-none!')
    rerender(
      <Animate preset="spin" show={false} data-testid="animate">
        Hello
      </Animate>
    )
    expect(node).toHaveAttribute('data-state', 'exiting')
    expect(node.className).toContain('data-[state=exiting]:animate-ds-fade-out')
  })

  it('keeps the element until the exit animation ends, then calls onExited', () => {
    const onExited = jest.fn()
    const { rerender } = render(
      <Animate show data-testid="animate" onExited={onExited}>
        Hello
      </Animate>
    )
    rerender(
      <Animate show={false} data-testid="animate" onExited={onExited}>
        Hello
      </Animate>
    )
    const node = screen.getByTestId('animate')
    expect(node).toHaveAttribute('data-state', 'exiting')
    expect(node).toHaveAttribute('aria-hidden', 'true')
    fireEvent.animationEnd(node)
    expect(screen.queryByTestId('animate')).not.toBeInTheDocument()
    expect(onExited).toHaveBeenCalledTimes(1)
  })

  it('merges onto the child with asChild and applies duration and delay', () => {
    render(
      <Animate asChild preset="pop" duration={200} delay={50}>
        <button type="button">Go</button>
      </Animate>
    )
    const button = screen.getByRole('button', { name: 'Go' })
    expect(button).toHaveAttribute('data-state', 'entering')
    expect(button).toHaveStyle({
      animationDuration: '200ms',
      animationDelay: '50ms',
    })
  })

  it('renders nothing while hidden', () => {
    render(<Animate show={false}>Hidden</Animate>)
    expect(screen.queryByText('Hidden')).not.toBeInTheDocument()
  })

  it('uses the duration and delay for the fallback timeout', () => {
    const { rerender } = render(
      <Animate duration={100} delay={100}>
        Bye
      </Animate>
    )
    rerender(
      <Animate show={false} duration={100} delay={100}>
        Bye
      </Animate>
    )
    act(() => {
      jest.advanceTimersByTime(300)
    })
    expect(screen.queryByText('Bye')).not.toBeInTheDocument()
  })
})

describe('components/AnimatedNumber', () => {
  it('rolls up to a new value and drops the old one when it finishes', () => {
    const { rerender } = render(<AnimatedNumber value={1} />)
    expect(screen.getByTestId('animated-number')).toHaveTextContent('1')
    rerender(<AnimatedNumber value={2} />)
    const root = screen.getByTestId('animated-number')
    expect(root.style.getPropertyValue('--ds-roll')).toBe('1')
    const leaving = screen.getByTestId('animated-number-leaving')
    expect(leaving).toHaveTextContent('1')
    expect(root.querySelector('[data-roll="in"]')).toHaveTextContent('2')
    fireEvent.animationEnd(leaving)
    expect(
      screen.queryByTestId('animated-number-leaving')
    ).not.toBeInTheDocument()
  })

  it('rolls down when the value drops and uses the formatter', () => {
    const { rerender } = render(
      <AnimatedNumber value={1500} format={value => `${value / 1000}K`} />
    )
    rerender(
      <AnimatedNumber value={1200} format={value => `${value / 1000}K`} />
    )
    const root = screen.getByTestId('animated-number')
    expect(root.style.getPropertyValue('--ds-roll')).toBe('-1')
    expect(root.querySelector('[data-roll="in"]')).toHaveTextContent('1.2K')
  })
})

describe('components/Burst', () => {
  it('draws a ring and the requested number of particles', () => {
    render(<Burst particles={5} distance={20} />)
    expect(screen.getByTestId('burst')).toHaveAttribute('aria-hidden', 'true')
    expect(
      screen.getByTestId('burst').style.getPropertyValue('--ds-burst-distance')
    ).toBe('20px')
    expect(screen.getAllByTestId('burst-particle')).toHaveLength(5)
    expect(screen.getByTestId('burst-ring')).toBeInTheDocument()
  })

  it('can drop the ring', () => {
    render(<Burst ring={false} />)
    expect(screen.queryByTestId('burst-ring')).not.toBeInTheDocument()
  })
})
