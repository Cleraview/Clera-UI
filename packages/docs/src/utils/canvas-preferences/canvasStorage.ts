import { canvasStorageKey } from '@/utils/canvas-preferences/storageKey'
import { parseCanvasStore } from '@/utils/canvas-preferences/parseCanvasStore'
import {
  EMPTY_CANVAS_STORE,
  type CanvasStore,
} from '@/utils/canvas-preferences/types'

const storage = (): Storage | null => {
  try {
    return typeof window === 'undefined' ? null : window.localStorage
  } catch {
    return null
  }
}

export const readCanvasStore = (key = canvasStorageKey()): CanvasStore => {
  try {
    return parseCanvasStore(storage()?.getItem(key) ?? null)
  } catch {
    return EMPTY_CANVAS_STORE
  }
}

const isEmptyStore = (store: CanvasStore) =>
  !store.applyToAll &&
  Object.keys(store.shared).length === 0 &&
  Object.keys(store.canvases).length === 0

export const writeCanvasStore = (
  store: CanvasStore,
  key = canvasStorageKey()
) => {
  try {
    const target = storage()
    if (!target) return
    if (isEmptyStore(store)) target.removeItem(key)
    else target.setItem(key, JSON.stringify(store))
  } catch {
    return
  }
}
