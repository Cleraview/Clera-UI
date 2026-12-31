import { act, renderHook } from '@testing-library/react'
import { useScrollSpy } from '..'

const tops: Record<string, number> = {}

const place = (next: Record<string, number>) => Object.assign(tops, next)

const addSection = (id: string, parent: HTMLElement = document.body) => {
  const section = document.createElement('section')
  section.id = id
  section.getBoundingClientRect = () => ({ top: tops[id] }) as DOMRect
  parent.appendChild(section)
  return section
}

const setPage = (scrollTop: number, scrollHeight = 5000) => {
  const root = document.documentElement
  Object.defineProperty(root, 'scrollHeight', {
    configurable: true,
    value: scrollHeight,
  })
  Object.defineProperty(root, 'clientHeight', {
    configurable: true,
    value: 800,
  })
  root.scrollTop = scrollTop
}

const scroll = () =>
  act(() => {
    document.dispatchEvent(new Event('scroll'))
    jest.advanceTimersByTime(20)
  })

const IDS = ['one', 'two', 'three']

beforeEach(() => {
  jest.useFakeTimers()
  document.body.innerHTML = ''
  window.scrollTo = jest.fn() as never
  setPage(0)
  place({ one: 50, two: 600, three: 1200 })
  IDS.forEach(id => addSection(id))
})

afterEach(() => jest.useRealTimers())

describe('useScrollSpy', () => {
  it('starts with the first section and follows the scroll', () => {
    const { result } = renderHook(() => useScrollSpy(IDS))
    expect(result.current.activeId).toBe('one')
    place({ one: -550, two: 0, three: 600 })
    setPage(600)
    scroll()
    expect(result.current.activeId).toBe('two')
  })

  it('counts a section once it is below the offset', () => {
    place({ one: -500, two: 60, three: 700 })
    const { result, rerender } = renderHook(
      ({ offset }) => useScrollSpy(IDS, { offset }),
      { initialProps: { offset: 0 } }
    )
    expect(result.current.activeId).toBe('one')
    rerender({ offset: 64 })
    expect(result.current.activeId).toBe('two')
  })

  it('respects scroll-margin-top on a section', () => {
    document.getElementById('two')!.style.scrollMarginTop = '64px'
    place({ one: -500, two: 60, three: 700 })
    const { result } = renderHook(() => useScrollSpy(IDS))
    expect(result.current.activeId).toBe('two')
  })

  it('picks the last section at the end of the page', () => {
    place({ one: -2000, two: -1000, three: 500 })
    setPage(4200)
    const { result } = renderHook(() => useScrollSpy(IDS))
    expect(result.current.activeId).toBe('three')
  })

  it('measures from the panel that scrolls', () => {
    const panel = document.createElement('div')
    panel.style.overflowY = 'auto'
    Object.defineProperty(panel, 'scrollHeight', { value: 900 })
    Object.defineProperty(panel, 'clientHeight', { value: 300 })
    panel.getBoundingClientRect = () => ({ top: 200 }) as DOMRect
    panel.scrollTo = jest.fn() as never
    document.body.innerHTML = ''
    document.body.appendChild(panel)
    place({ one: 0, two: 200, three: 500 })
    IDS.forEach(id => addSection(id, panel))
    const { result } = renderHook(() => useScrollSpy(IDS))
    expect(result.current.activeId).toBe('two')
    act(() => result.current.scrollToSection('three'))
    expect(panel.scrollTo).toHaveBeenCalledWith({
      top: 300,
      behavior: 'smooth',
    })
    expect(window.scrollTo).not.toHaveBeenCalled()
  })

  it('keeps the chosen section until the reader scrolls again', () => {
    const { result } = renderHook(() => useScrollSpy(IDS))
    act(() => result.current.scrollToSection('three'))
    expect(result.current.activeId).toBe('three')
    place({ one: -500, two: 0, three: 600 })
    scroll()
    expect(result.current.activeId).toBe('three')
    act(() => jest.advanceTimersByTime(200))
    expect(result.current.activeId).toBe('three')
    scroll()
    expect(result.current.activeId).toBe('two')
  })

  it('moves focus to the section and cleans up after it', () => {
    const { result } = renderHook(() => useScrollSpy(IDS))
    const section = document.getElementById('two')!
    act(() => result.current.scrollToSection('two'))
    expect(section).toHaveFocus()
    act(() => section.blur())
    expect(section).not.toHaveAttribute('tabindex')
  })

  it('reports each change once', () => {
    const onActiveChange = jest.fn()
    renderHook(() => useScrollSpy(IDS, { onActiveChange }))
    expect(onActiveChange.mock.calls).toEqual([['one']])
    scroll()
    expect(onActiveChange).toHaveBeenCalledTimes(1)
  })

  it('takes the offset as a part of the height', () => {
    place({ one: -500, two: 390, three: 1200 })
    const { result } = renderHook(() => useScrollSpy(IDS, { offset: '50%' }))
    expect(result.current.activeId).toBe('two')
  })

  it('reports the way to the next section on each scroll', () => {
    const onProgress = jest.fn()
    renderHook(() => useScrollSpy(IDS, { onProgress }))
    place({ one: -150, two: 450, three: 1050 })
    setPage(200)
    scroll()
    expect(onProgress).toHaveBeenLastCalledWith({
      index: 0,
      progress: 0.25,
      distanceToNext: 450,
    })
  })

  it('counts missing sections in the reported index', () => {
    document.getElementById('one')!.remove()
    const onProgress = jest.fn()
    renderHook(() => useScrollSpy(IDS, { onProgress }))
    expect(onProgress.mock.calls[0][0].index).toBe(1)
  })

  it('keeps reporting after a jump and ends on the chosen section', () => {
    const onProgress = jest.fn()
    const { result } = renderHook(() => useScrollSpy(IDS, { onProgress }))
    act(() => result.current.scrollToSection('three'))
    place({ one: -500, two: 0, three: 600 })
    scroll()
    expect(onProgress.mock.lastCall[0].index).toBe(1)
    act(() => jest.advanceTimersByTime(200))
    expect(onProgress).toHaveBeenLastCalledWith({
      index: 2,
      progress: 0,
      distanceToNext: null,
    })
    expect(result.current.activeId).toBe('three')
  })

  it('returns null when no section exists', () => {
    const { result } = renderHook(() => useScrollSpy(['missing']))
    expect(result.current.activeId).toBeNull()
    expect(() =>
      act(() => result.current.scrollToSection('missing'))
    ).not.toThrow()
  })
})
