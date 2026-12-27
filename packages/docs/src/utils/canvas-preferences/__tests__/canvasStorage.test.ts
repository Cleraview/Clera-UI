import {
  readCanvasStore,
  writeCanvasStore,
} from '@/utils/canvas-preferences/canvasStorage'
import {
  canvasStorageEnvironment,
  canvasStorageKey,
} from '@/utils/canvas-preferences/storageKey'
import { EMPTY_CANVAS_STORE } from '@/utils/canvas-preferences/types'

describe('canvas preferences storage', () => {
  afterEach(() => window.localStorage.clear())

  it('prefixes the key with the environment', () => {
    expect(canvasStorageEnvironment('production')).toBe('prod')
    expect(canvasStorageEnvironment('development')).toBe('dev')
    expect(canvasStorageEnvironment('test')).toBe('dev')
    expect(canvasStorageKey('prod')).toBe('clera:prod:canvas-preferences')
    expect(canvasStorageKey('dev')).toBe('clera:dev:canvas-preferences')
  })

  it('writes and reads the store as one object', () => {
    const store = {
      ...EMPTY_CANVAS_STORE,
      canvases: { first: { options: { longText: true } } },
    }
    writeCanvasStore(store, 'test-key')
    expect(window.localStorage.getItem('test-key')).toBe(JSON.stringify(store))
    expect(readCanvasStore('test-key')).toEqual(store)
  })

  it('removes the key when nothing is left to save', () => {
    window.localStorage.setItem('test-key', '{}')
    writeCanvasStore(EMPTY_CANVAS_STORE, 'test-key')
    expect(window.localStorage.getItem('test-key')).toBeNull()
  })

  it('falls back to the empty store when storage throws', () => {
    const getItem = jest
      .spyOn(Storage.prototype, 'getItem')
      .mockImplementation(() => {
        throw new Error('blocked')
      })
    expect(readCanvasStore('test-key')).toEqual(EMPTY_CANVAS_STORE)
    getItem.mockRestore()
  })
})
