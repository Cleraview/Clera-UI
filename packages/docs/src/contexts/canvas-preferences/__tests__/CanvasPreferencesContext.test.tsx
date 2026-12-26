import { act, render, renderHook, screen } from '@testing-library/react'
import {
  CanvasPreferencesProvider,
  DEFAULT_CANVAS_PREFERENCES,
  useCanvasPreferences,
} from '@/contexts/canvas-preferences/CanvasPreferencesContext'

const Reader = ({ name }: { name: string }) => {
  const { preferences, update } = useCanvasPreferences()
  return (
    <button type="button" onClick={() => update({ background: 'grid' })}>
      {name}: {preferences.background}
    </button>
  )
}

describe('contexts/CanvasPreferences', () => {
  it('starts with a plain surface and no forced theme', () => {
    const { result } = renderHook(() => useCanvasPreferences())
    expect(result.current.preferences).toEqual(DEFAULT_CANVAS_PREFERENCES)
    expect(result.current.preferences.background).toBe('surface')
    expect(result.current.preferences.theme).toBeUndefined()
  })

  it('shares one set of preferences across the page', () => {
    render(
      <CanvasPreferencesProvider>
        <Reader name="first" />
        <Reader name="second" />
      </CanvasPreferencesProvider>
    )
    act(() => screen.getByRole('button', { name: /first/ }).click())
    expect(screen.getByRole('button', { name: /second/ })).toHaveTextContent(
      'second: grid'
    )
  })

  it('keeps preferences local without a provider', () => {
    render(
      <>
        <Reader name="first" />
        <Reader name="second" />
      </>
    )
    act(() => screen.getByRole('button', { name: /first/ }).click())
    expect(screen.getByRole('button', { name: /first/ })).toHaveTextContent(
      'first: grid'
    )
    expect(screen.getByRole('button', { name: /second/ })).toHaveTextContent(
      'second: surface'
    )
  })

  it('merges partial updates', () => {
    const { result } = renderHook(() => useCanvasPreferences())
    act(() => result.current.update({ direction: 'rtl' }))
    act(() => result.current.update({ outlines: true }))
    expect(result.current.preferences).toMatchObject({
      direction: 'rtl',
      outlines: true,
      background: 'surface',
    })
  })
})
