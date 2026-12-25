import { act, renderHook } from '@testing-library/react'
import {
  useVisibleViewport,
  VIEWPORT_HEIGHT_VAR,
  VIEWPORT_TOP_VAR,
} from '@/components/search-dialog/_hooks/useVisibleViewport'

type Listener = () => void

const createViewport = () => {
  const listeners = new Map<string, Set<Listener>>()
  return {
    offsetTop: 0,
    height: 800,
    addEventListener: jest.fn((type: string, listener: Listener) => {
      if (!listeners.has(type)) listeners.set(type, new Set())
      listeners.get(type)?.add(listener)
    }),
    removeEventListener: jest.fn((type: string, listener: Listener) => {
      listeners.get(type)?.delete(listener)
    }),
    emit: (type: string) =>
      listeners.get(type)?.forEach(listener => listener()),
    count: () =>
      [...listeners.values()].reduce((total, set) => total + set.size, 0),
  }
}

const readVar = (name: string) =>
  document.documentElement.style.getPropertyValue(name)

describe('useVisibleViewport', () => {
  let viewport: ReturnType<typeof createViewport>
  let pendingFrames: FrameRequestCallback[]

  const flushFrames = () => {
    const frames = pendingFrames
    pendingFrames = []
    frames.forEach(frame => frame(0))
  }

  beforeEach(() => {
    viewport = createViewport()
    pendingFrames = []
    Object.defineProperty(window, 'visualViewport', {
      configurable: true,
      value: viewport,
    })
    jest
      .spyOn(window, 'requestAnimationFrame')
      .mockImplementation(callback => pendingFrames.push(callback))
  })

  afterEach(() => {
    jest.restoreAllMocks()
  })

  it('does nothing while closed', () => {
    renderHook(() => useVisibleViewport(false))
    expect(viewport.addEventListener).not.toHaveBeenCalled()
    expect(readVar(VIEWPORT_TOP_VAR)).toBe('')
  })

  it('writes the visible area when opened', () => {
    renderHook(() => useVisibleViewport(true))
    expect(readVar(VIEWPORT_TOP_VAR)).toBe('0px')
    expect(readVar(VIEWPORT_HEIGHT_VAR)).toBe('800px')
  })

  it('follows the keyboard opening and the viewport panning', () => {
    renderHook(() => useVisibleViewport(true))
    viewport.offsetTop = 240
    viewport.height = 420
    act(() => {
      viewport.emit('resize')
      viewport.emit('scroll')
    })
    expect(pendingFrames).toHaveLength(1)
    act(flushFrames)
    expect(readVar(VIEWPORT_TOP_VAR)).toBe('240px')
    expect(readVar(VIEWPORT_HEIGHT_VAR)).toBe('420px')
    viewport.offsetTop = 120
    act(() => {
      viewport.emit('scroll')
      flushFrames()
    })
    expect(readVar(VIEWPORT_TOP_VAR)).toBe('120px')
  })

  it('removes listeners and variables when closed', () => {
    const { rerender } = renderHook(
      ({ isOpen }) => useVisibleViewport(isOpen),
      {
        initialProps: { isOpen: true },
      }
    )
    rerender({ isOpen: false })
    expect(viewport.count()).toBe(0)
    expect(readVar(VIEWPORT_TOP_VAR)).toBe('')
    expect(readVar(VIEWPORT_HEIGHT_VAR)).toBe('')
  })
})
