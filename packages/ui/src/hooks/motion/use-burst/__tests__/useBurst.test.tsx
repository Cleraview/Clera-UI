import { act, renderHook } from '@testing-library/react'
import { useBurst } from '..'

const originalMatchMedia = window.matchMedia

beforeEach(() => jest.useFakeTimers())

afterEach(() => {
  jest.useRealTimers()
  window.matchMedia = originalMatchMedia
})

describe('hooks/useBurst', () => {
  it('plays on fire and stops after the duration', () => {
    const { result } = renderHook(() => useBurst<'react'>({ duration: 500 }))
    expect(result.current).toMatchObject({ count: 0, playing: false })
    act(() => result.current.fire('react'))
    expect(result.current).toMatchObject({
      count: 1,
      kind: 'react',
      playing: true,
    })
    act(() => {
      jest.advanceTimersByTime(500)
    })
    expect(result.current.playing).toBe(false)
  })

  it('restarts with a new count on every fire', () => {
    const { result } = renderHook(() => useBurst())
    act(() => result.current.fire())
    act(() => result.current.fire())
    expect(result.current.count).toBe(2)
  })

  it('does nothing with reduced motion', () => {
    window.matchMedia = jest.fn((query: string) => ({
      matches: query.includes('reduced-motion'),
      media: query,
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
    })) as unknown as typeof window.matchMedia
    const { result } = renderHook(() => useBurst())
    act(() => result.current.fire())
    expect(result.current).toMatchObject({ count: 0, playing: false })
  })
})
