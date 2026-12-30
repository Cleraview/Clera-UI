import { parseCanvasStore } from '@/utils/canvas-preferences/parseCanvasStore'
import { EMPTY_CANVAS_STORE } from '@/utils/canvas-preferences/types'

describe('parseCanvasStore', () => {
  it('returns the empty store for missing, broken or old data', () => {
    expect(parseCanvasStore(null)).toEqual(EMPTY_CANVAS_STORE)
    expect(parseCanvasStore('{not json')).toEqual(EMPTY_CANVAS_STORE)
    expect(parseCanvasStore('[]')).toEqual(EMPTY_CANVAS_STORE)
    expect(parseCanvasStore(JSON.stringify({ version: 0 }))).toEqual(
      EMPTY_CANVAS_STORE
    )
  })

  it('keeps valid values and drops unknown ones', () => {
    const store = parseCanvasStore(
      JSON.stringify({
        version: 1,
        applyToAll: true,
        shared: { background: 'grid', padding: 'huge', outlines: 'yes' },
        canvases: {
          'components-banner--solid': {
            preferences: { theme: 'dark', direction: 'up' },
            options: { longText: true, size: 'lg', broken: { nested: 1 } },
          },
          'components-empty--story': { preferences: { padding: 'huge' } },
          'components-wrong--story': 'not an entry',
        },
      })
    )
    expect(store).toEqual({
      version: 1,
      applyToAll: true,
      shared: { background: 'grid' },
      canvases: {
        'components-banner--solid': {
          preferences: { theme: 'dark' },
          options: { longText: true, size: 'lg' },
        },
      },
    })
  })
})
