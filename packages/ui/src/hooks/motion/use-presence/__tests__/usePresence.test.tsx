import {
  act,
  fireEvent,
  render,
  renderHook,
  screen,
} from '@testing-library/react'
import { mergePresence, usePresence, usePresenceList } from '..'

const originalMatchMedia = window.matchMedia

const mockReducedMotion = (reduce: boolean) => {
  window.matchMedia = jest.fn((query: string) => ({
    matches: reduce && query.includes('reduced-motion'),
    media: query,
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
  })) as unknown as typeof window.matchMedia
}

beforeEach(() => jest.useFakeTimers())

afterEach(() => {
  jest.useRealTimers()
  window.matchMedia = originalMatchMedia
})

const Box = ({ show, onExited }: { show: boolean; onExited?: () => void }) => {
  const presence = usePresence(show, { onExited })
  if (!presence.mounted) return null
  return <div data-testid="box" {...presence.props} />
}

describe('hooks/usePresence', () => {
  it('enters, then settles when the animation ends', () => {
    render(<Box show />)
    const box = screen.getByTestId('box')
    expect(box).toHaveAttribute('data-state', 'entering')
    fireEvent.animationEnd(box)
    expect(box).toHaveAttribute('data-state', 'entered')
  })

  it('skips the enter state when appear is off', () => {
    const { result } = renderHook(() => usePresence(true, { appear: false }))
    expect(result.current.state).toBe('entered')
  })

  it('stays mounted while exiting and unmounts when the animation ends', () => {
    const onExited = jest.fn()
    const { rerender } = render(<Box show onExited={onExited} />)
    rerender(<Box show={false} onExited={onExited} />)
    const box = screen.getByTestId('box')
    expect(box).toHaveAttribute('data-state', 'exiting')
    fireEvent.animationEnd(box)
    expect(screen.queryByTestId('box')).not.toBeInTheDocument()
    expect(onExited).toHaveBeenCalledTimes(1)
  })

  it('ignores animation ends that bubble up from children', () => {
    const { rerender } = render(<Box show />)
    rerender(<Box show={false} />)
    const box = screen.getByTestId('box')
    const child = document.createElement('span')
    box.appendChild(child)
    fireEvent.animationEnd(child)
    expect(screen.getByTestId('box')).toBeInTheDocument()
  })

  it('falls back to the timeout when no animation runs', () => {
    const { rerender } = render(<Box show />)
    rerender(<Box show={false} />)
    act(() => {
      jest.advanceTimersByTime(600)
    })
    expect(screen.queryByTestId('box')).not.toBeInTheDocument()
  })

  it('unmounts right away with reduced motion', () => {
    mockReducedMotion(true)
    const { rerender } = render(<Box show />)
    rerender(<Box show={false} />)
    act(() => {
      jest.advanceTimersByTime(0)
    })
    expect(screen.queryByTestId('box')).not.toBeInTheDocument()
  })

  it('starts unmounted when not present', () => {
    render(<Box show={false} />)
    expect(screen.queryByTestId('box')).not.toBeInTheDocument()
  })
})

const List = ({ items }: { items: string[] }) => {
  const entries = usePresenceList(items, item => item)
  return (
    <ul>
      {entries.map(entry => (
        <li key={entry.key} data-testid={entry.key} {...entry.props}>
          {entry.item}
        </li>
      ))}
    </ul>
  )
}

describe('hooks/usePresenceList', () => {
  it('does not animate the first render, then animates additions', () => {
    const { rerender } = render(<List items={['a', 'b']} />)
    expect(screen.getByTestId('a')).toHaveAttribute('data-state', 'entered')
    rerender(<List items={['a', 'c', 'b']} />)
    expect(screen.getByTestId('c')).toHaveAttribute('data-state', 'entering')
    fireEvent.animationEnd(screen.getByTestId('c'))
    expect(screen.getByTestId('c')).toHaveAttribute('data-state', 'entered')
  })

  it('keeps removed items in place until they finish exiting', () => {
    const { rerender } = render(<List items={['a', 'b', 'c']} />)
    rerender(<List items={['a', 'c']} />)
    const items = screen.getAllByRole('listitem').map(item => item.textContent)
    expect(items).toEqual(['a', 'b', 'c'])
    expect(screen.getByTestId('b')).toHaveAttribute('data-state', 'exiting')
    fireEvent.animationEnd(screen.getByTestId('b'))
    expect(screen.queryByTestId('b')).not.toBeInTheDocument()
  })

  it('brings an exiting item back when it is added again', () => {
    const { rerender } = render(<List items={['a', 'b']} />)
    rerender(<List items={['a']} />)
    rerender(<List items={['a', 'b']} />)
    expect(screen.getByTestId('b')).toHaveAttribute('data-state', 'entering')
  })

  it('settles everything after the timeout', () => {
    const { rerender } = render(<List items={['a']} />)
    rerender(<List items={['b']} />)
    act(() => {
      jest.advanceTimersByTime(600)
    })
    expect(screen.queryByTestId('a')).not.toBeInTheDocument()
    expect(screen.getByTestId('b')).toHaveAttribute('data-state', 'entered')
  })
})

describe('hooks/mergePresence', () => {
  it('keeps order and marks removals', () => {
    const merged = mergePresence(
      [
        { key: 'a', item: 'a', state: 'entered' },
        { key: 'b', item: 'b', state: 'entered' },
      ],
      ['b', 'c'],
      (item: string) => item
    )
    expect(merged.map(entry => [entry.key, entry.state])).toEqual([
      ['a', 'exiting'],
      ['b', 'entered'],
      ['c', 'entering'],
    ])
  })
})
