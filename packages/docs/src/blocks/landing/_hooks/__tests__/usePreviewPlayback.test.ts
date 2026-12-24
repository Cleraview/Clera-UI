import { act, renderHook } from '@testing-library/react'
import {
  PREVIEW_LOOP_MS,
  usePreviewPlayback,
} from '@/blocks/landing/_hooks/usePreviewPlayback'

const mockReduced = jest.fn(() => false)
jest.mock('@ui/hooks/motion/use-reduced-motion', () => ({
  useReducedMotion: () => mockReduced(),
}))

describe('usePreviewPlayback', () => {
  beforeEach(() => {
    jest.useFakeTimers()
    mockReduced.mockReturnValue(false)
  })

  afterEach(() => {
    jest.useRealTimers()
  })

  it('stays idle until started', () => {
    const { result } = renderHook(() => usePreviewPlayback())
    expect(result.current.playing).toBe(false)
    expect(result.current.cycle).toBe(0)
    act(() => jest.advanceTimersByTime(PREVIEW_LOOP_MS * 3))
    expect(result.current.cycle).toBe(0)
  })

  it('restarts once on start and loops while playing', () => {
    const { result } = renderHook(() => usePreviewPlayback())
    act(() => result.current.start())
    expect(result.current.playing).toBe(true)
    expect(result.current.cycle).toBe(1)
    act(() => result.current.start())
    expect(result.current.cycle).toBe(1)
    act(() => jest.advanceTimersByTime(PREVIEW_LOOP_MS * 2))
    expect(result.current.cycle).toBe(3)
  })

  it('stops looping on stop', () => {
    const { result } = renderHook(() => usePreviewPlayback())
    act(() => result.current.start())
    act(() => result.current.stop())
    expect(result.current.playing).toBe(false)
    act(() => jest.advanceTimersByTime(PREVIEW_LOOP_MS * 2))
    expect(result.current.cycle).toBe(1)
  })

  it('never plays under reduced motion', () => {
    mockReduced.mockReturnValue(true)
    const { result } = renderHook(() => usePreviewPlayback())
    act(() => result.current.start())
    expect(result.current.playing).toBe(false)
    expect(result.current.cycle).toBe(0)
  })
})
