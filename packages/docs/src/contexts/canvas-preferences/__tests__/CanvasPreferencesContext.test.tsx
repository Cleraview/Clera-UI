import { act, render, renderHook, screen } from '@testing-library/react'
import {
  CanvasPreferencesProvider,
  DEFAULT_CANVAS_PREFERENCES,
  useCanvasPreferences,
} from '@/contexts/canvas-preferences/CanvasPreferencesContext'
import { canvasStorageKey } from '@/utils/canvas-preferences/storageKey'

const STORAGE_KEY = canvasStorageKey()

const Reader = ({ canvasId }: { canvasId: string }) => {
  const { preferences, update, setAppliedToAll } =
    useCanvasPreferences(canvasId)
  return (
    <div>
      <button type="button" onClick={() => update({ background: 'grid' })}>
        {canvasId}: {preferences.background}
      </button>
      <button type="button" onClick={() => setAppliedToAll(true)}>
        share {canvasId}
      </button>
    </div>
  )
}

const renderReaders = () =>
  render(
    <CanvasPreferencesProvider>
      <Reader canvasId="first" />
      <Reader canvasId="second" />
    </CanvasPreferencesProvider>
  )

const click = (name: RegExp) =>
  act(() => screen.getByRole('button', { name }).click())

describe('contexts/CanvasPreferences', () => {
  afterEach(() => window.localStorage.clear())

  it('starts with a plain surface and no forced theme', () => {
    const { result } = renderHook(() => useCanvasPreferences('canvas'))
    expect(result.current.preferences).toEqual(DEFAULT_CANVAS_PREFERENCES)
    expect(result.current.isAppliedToAll).toBe(false)
  })

  it('keeps preferences for each canvas apart', () => {
    renderReaders()
    click(/^first:/)
    expect(screen.getByRole('button', { name: /^first:/ })).toHaveTextContent(
      'first: grid'
    )
    expect(screen.getByRole('button', { name: /^second:/ })).toHaveTextContent(
      'second: surface'
    )
  })

  it('shares one canvas preferences with every canvas when applied to all', () => {
    renderReaders()
    click(/^first:/)
    click(/share first/)
    expect(screen.getByRole('button', { name: /^second:/ })).toHaveTextContent(
      'second: grid'
    )
  })

  it('saves changes under the environment key', () => {
    renderReaders()
    click(/^first:/)
    expect(JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '')).toEqual({
      version: 1,
      applyToAll: false,
      shared: {},
      canvases: { first: { preferences: { background: 'grid' } } },
    })
  })

  it('reads saved preferences after mounting', () => {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        version: 1,
        applyToAll: false,
        shared: {},
        canvases: { second: { preferences: { background: 'dots' } } },
      })
    )
    renderReaders()
    expect(screen.getByRole('button', { name: /^second:/ })).toHaveTextContent(
      'second: dots'
    )
  })

  it('keeps preferences in memory without a provider', () => {
    const { result } = renderHook(() => useCanvasPreferences('canvas'))
    act(() => result.current.update({ direction: 'rtl' }))
    act(() => result.current.update({ outlines: true }))
    expect(result.current.preferences).toMatchObject({
      direction: 'rtl',
      outlines: true,
      background: 'surface',
    })
    expect(window.localStorage.getItem(STORAGE_KEY)).toBeNull()
  })

  it('resets the canvas back to the defaults', () => {
    const { result } = renderHook(() => useCanvasPreferences('canvas'))
    act(() => result.current.update({ padding: 'none' }))
    act(() => result.current.reset())
    expect(result.current.preferences).toEqual(DEFAULT_CANVAS_PREFERENCES)
  })
})
