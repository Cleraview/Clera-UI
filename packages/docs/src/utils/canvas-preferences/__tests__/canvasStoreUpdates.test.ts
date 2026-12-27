import {
  resetCanvas,
  resolvePreferences,
  setApplyToAll,
  updateOptions,
  updatePreferences,
} from '@/utils/canvas-preferences/canvasStoreUpdates'
import {
  DEFAULT_CANVAS_PREFERENCES,
  EMPTY_CANVAS_STORE,
} from '@/utils/canvas-preferences/types'

describe('canvasStoreUpdates', () => {
  it('stores only the preferences that differ from the defaults', () => {
    const changed = updatePreferences(EMPTY_CANVAS_STORE, 'first', {
      background: 'grid',
      padding: 'compact',
    })
    expect(changed.canvases).toEqual({
      first: { preferences: { background: 'grid' } },
    })
    const restored = updatePreferences(changed, 'first', {
      background: 'surface',
    })
    expect(restored.canvases).toEqual({})
  })

  it('resolves each canvas on its own until preferences apply to all', () => {
    const store = updatePreferences(EMPTY_CANVAS_STORE, 'first', {
      direction: 'rtl',
    })
    expect(resolvePreferences(store, 'first').direction).toBe('rtl')
    expect(resolvePreferences(store, 'second')).toEqual(
      DEFAULT_CANVAS_PREFERENCES
    )
  })

  it('copies the current canvas into the shared slot when applied to all', () => {
    const own = updatePreferences(EMPTY_CANVAS_STORE, 'first', {
      theme: 'dark',
    })
    const shared = setApplyToAll(own, 'first', true)
    expect(shared).toMatchObject({
      applyToAll: true,
      shared: { theme: 'dark' },
    })
    expect(resolvePreferences(shared, 'second').theme).toBe('dark')
    const updated = updatePreferences(shared, 'second', { padding: 'none' })
    expect(updated.shared).toEqual({ theme: 'dark', padding: 'none' })
    expect(updated.canvases).toEqual(own.canvases)
  })

  it('returns each canvas to its own preferences when applying to all is off', () => {
    const shared = setApplyToAll(
      updatePreferences(EMPTY_CANVAS_STORE, 'first', { theme: 'dark' }),
      'first',
      true
    )
    const separate = setApplyToAll(shared, 'first', false)
    expect(resolvePreferences(separate, 'second').theme).toBeUndefined()
    expect(resolvePreferences(separate, 'first').theme).toBe('dark')
  })

  it('stores options that differ from their defaults', () => {
    const defaults = { longText: false, closable: true }
    const changed = updateOptions(
      EMPTY_CANVAS_STORE,
      'first',
      { longText: true, closable: true },
      defaults
    )
    expect(changed.canvases.first).toEqual({ options: { longText: true } })
    expect(
      updateOptions(changed, 'first', { longText: false }, defaults).canvases
    ).toEqual({})
  })

  it('resets the options and preferences of one canvas', () => {
    const store = updateOptions(
      updatePreferences(EMPTY_CANVAS_STORE, 'first', { padding: 'none' }),
      'first',
      { longText: true },
      { longText: false }
    )
    expect(resetCanvas(store, 'first').canvases).toEqual({})
  })

  it('resets the shared preferences when they apply to all', () => {
    const store = setApplyToAll(
      updatePreferences(EMPTY_CANVAS_STORE, 'first', { padding: 'none' }),
      'first',
      true
    )
    const reset = resetCanvas(store, 'first')
    expect(reset.shared).toEqual({})
    expect(reset.applyToAll).toBe(true)
  })
})
