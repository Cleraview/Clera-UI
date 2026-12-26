import { act, renderHook } from '@testing-library/react'
import { useReducedMotion } from '..'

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

describe('hooks/useReducedMotion', () => {
  it('reports the reduced motion preference', () => {
    const media = mockMatchMedia({ '(prefers-reduced-motion: reduce)': false })
    const { result } = renderHook(() => useReducedMotion())
    expect(result.current).toBe(false)
    act(() => media.set('(prefers-reduced-motion: reduce)', true))
    expect(result.current).toBe(true)
  })
})
