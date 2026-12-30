import {
  DEFAULT_CANVAS_PREFERENCES,
  type CanvasEntry,
  type CanvasOptionValues,
  type CanvasPreferences,
  type CanvasStore,
} from '@/utils/canvas-preferences/types'

const changedFrom = <Values extends object>(
  values: Partial<Values>,
  defaults: Partial<Values>
): Partial<Values> =>
  Object.fromEntries(
    Object.entries(values).filter(
      ([key, value]) => defaults[key as keyof Values] !== value
    )
  ) as Partial<Values>

const isEmpty = (value: object | undefined) =>
  !value || Object.keys(value).length === 0

const writeEntry = (
  store: CanvasStore,
  canvasId: string,
  entry: CanvasEntry
): CanvasStore => {
  const canvases = { ...store.canvases }
  const cleaned: CanvasEntry = {
    ...(isEmpty(entry.preferences) ? {} : { preferences: entry.preferences }),
    ...(isEmpty(entry.options) ? {} : { options: entry.options }),
  }
  if (isEmpty(cleaned)) delete canvases[canvasId]
  else canvases[canvasId] = cleaned
  return { ...store, canvases }
}

export const resolvePreferences = (
  store: CanvasStore,
  canvasId: string
): CanvasPreferences => {
  const own = store.applyToAll
    ? store.shared
    : store.canvases[canvasId]?.preferences
  return { ...DEFAULT_CANVAS_PREFERENCES, ...own }
}

export const updatePreferences = (
  store: CanvasStore,
  canvasId: string,
  changes: Partial<CanvasPreferences>
): CanvasStore => {
  const next = changedFrom(
    { ...resolvePreferences(store, canvasId), ...changes },
    DEFAULT_CANVAS_PREFERENCES
  )
  if (store.applyToAll) return { ...store, shared: next }
  const entry = store.canvases[canvasId] ?? {}
  return writeEntry(store, canvasId, { ...entry, preferences: next })
}

export const setApplyToAll = (
  store: CanvasStore,
  canvasId: string,
  isOn: boolean
): CanvasStore => {
  if (store.applyToAll === isOn) return store
  if (!isOn) return { ...store, applyToAll: false }
  const shared = changedFrom(
    resolvePreferences(store, canvasId),
    DEFAULT_CANVAS_PREFERENCES
  )
  return { ...store, applyToAll: true, shared }
}

export const updateOptions = (
  store: CanvasStore,
  canvasId: string,
  changes: CanvasOptionValues,
  defaults: CanvasOptionValues
): CanvasStore => {
  const entry = store.canvases[canvasId] ?? {}
  const options = changedFrom<CanvasOptionValues>(
    { ...entry.options, ...changes },
    defaults
  ) as CanvasOptionValues
  return writeEntry(store, canvasId, { ...entry, options })
}

export const resetCanvas = (
  store: CanvasStore,
  canvasId: string
): CanvasStore => {
  const withoutOptions = writeEntry(store, canvasId, {
    preferences: store.canvases[canvasId]?.preferences,
  })
  if (store.applyToAll) return { ...withoutOptions, shared: {} }
  return writeEntry(withoutOptions, canvasId, {})
}
