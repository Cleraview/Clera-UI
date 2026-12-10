import { act, renderHook } from '@testing-library/react'
import { useMediaQuery } from '..'

type Listener = () => void

const mockMatchMedia = (initial: Record<string, boolean>) => {
  const state = { ...initial }
  const listeners = new Map<string, Set<Listener>>()
  window.matchMedia = jest.fn((query: string) => ({
    get matches() {
      return state[query] ?? false
    },
    media: query,
    addEventListener: (_: string, fn: Listener) => {
      if (!listeners.has(query)) listeners.set(query, new Set())
      listeners.get(query)?.add(fn)
    },
    removeEventListener: (_: string, fn: Listener) => {
      listeners.get(query)?.delete(fn)
    },
  })) as unknown as typeof window.matchMedia
  return {
    set(query: string, value: boolean) {
      state[query] = value
      listeners.get(query)?.forEach(fn => fn())
    },
    count: (query: string) => listeners.get(query)?.size ?? 0,
  }
}

const originalMatchMedia = window.matchMedia

afterEach(() => {
  window.matchMedia = originalMatchMedia
})

describe('hooks/useMediaQuery', () => {
  it('reads the query and follows changes', () => {
    const media = mockMatchMedia({ '(min-width: 600px)': true })
    const { result, unmount } = renderHook(() =>
      useMediaQuery('(min-width: 600px)')
    )
    expect(result.current).toBe(true)
    act(() => media.set('(min-width: 600px)', false))
    expect(result.current).toBe(false)
    unmount()
    expect(media.count('(min-width: 600px)')).toBe(0)
  })

  it('falls back to the server value without matchMedia', () => {
    window.matchMedia = undefined as unknown as typeof window.matchMedia
    const { result } = renderHook(() => useMediaQuery('(hover: hover)', true))
    expect(result.current).toBe(true)
  })
})
