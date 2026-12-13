import { render, screen } from '@testing-library/react'
import { Bubble } from '../Bubble'

const LONG_NAME = 'Amara Okafor Wellington Baptiste'

describe('Bubble truncation', () => {
  it('keeps the name on one line with the full name on hover', () => {
    render(<Bubble name={LONG_NAME}>Hello</Bubble>)
    const name = screen.getByText(LONG_NAME)
    expect(name).toHaveClass('truncate', 'max-w-full')
    expect(name).toHaveAttribute('title', LONG_NAME)
  })

  it('keeps a name next to the time on one line too', () => {
    render(
      <Bubble name={LONG_NAME} time="9:36 AM" timePlacement="name">
        Hello
      </Bubble>
    )
    const name = screen.getByText(LONG_NAME)
    expect(name).toHaveClass('truncate')
    expect(name).toHaveAttribute('title', LONG_NAME)
  })

  it('wraps the message by default', () => {
    render(<Bubble>Hello</Bubble>)
    expect(screen.queryByTestId('bubble-text')).not.toBeInTheDocument()
  })

  it('clamps the message to one line with truncate', () => {
    render(<Bubble truncate>Hello</Bubble>)
    const text = screen.getByTestId('bubble-text')
    expect(text).toHaveClass('line-clamp-(--bubble-lines)')
    expect(text.style.getPropertyValue('--bubble-lines')).toBe('1')
  })

  it('clamps the message to a number of lines', () => {
    render(<Bubble truncate={3}>Hello</Bubble>)
    expect(
      screen.getByTestId('bubble-text').style.getPropertyValue('--bubble-lines')
    ).toBe('3')
  })

  it('keeps an inside time beside a truncated message', () => {
    render(
      <Bubble truncate time="9:36 AM" timePlacement="inside">
        Hello
      </Bubble>
    )
    const meta = screen.getByTestId('bubble-inside-meta')
    expect(meta).toHaveClass('shrink-0')
    expect(meta).not.toHaveClass('float-end')
    expect(meta.parentElement).toHaveClass('flex')
  })
})
