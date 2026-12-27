import {
  CANVAS_BACKGROUND_VALUES,
  CANVAS_DIRECTION_VALUES,
  CANVAS_PADDING_VALUES,
  CANVAS_STORE_VERSION,
  CANVAS_THEME_VALUES,
  EMPTY_CANVAS_STORE,
  type CanvasEntry,
  type CanvasOptionValues,
  type CanvasPreferences,
  type CanvasStore,
} from '@/utils/canvas-preferences/types'

type UnknownRecord = Record<string, unknown>

const isRecord = (value: unknown): value is UnknownRecord =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

const pickOneOf = <Value extends string>(
  allowed: readonly Value[],
  value: unknown
): Value | undefined =>
  allowed.find(candidate => candidate === value) ?? undefined

const withoutUndefined = <Entry extends object>(entry: Entry): Entry =>
  Object.fromEntries(
    Object.entries(entry).filter(([, value]) => value !== undefined)
  ) as Entry

export const parsePreferences = (
  value: unknown
): Partial<CanvasPreferences> => {
  if (!isRecord(value)) return {}
  return withoutUndefined({
    theme: pickOneOf(CANVAS_THEME_VALUES, value.theme),
    background: pickOneOf(CANVAS_BACKGROUND_VALUES, value.background),
    padding: pickOneOf(CANVAS_PADDING_VALUES, value.padding),
    direction: pickOneOf(CANVAS_DIRECTION_VALUES, value.direction),
    outlines: typeof value.outlines === 'boolean' ? value.outlines : undefined,
  })
}

const isOptionValue = (value: unknown) =>
  typeof value === 'boolean' || typeof value === 'string'

const parseOptions = (value: unknown): CanvasOptionValues => {
  if (!isRecord(value)) return {}
  return Object.fromEntries(
    Object.entries(value).filter(([, option]) => isOptionValue(option))
  ) as CanvasOptionValues
}

const parseEntry = (value: unknown): CanvasEntry => {
  if (!isRecord(value)) return {}
  const preferences = parsePreferences(value.preferences)
  const options = parseOptions(value.options)
  return withoutUndefined({
    preferences: Object.keys(preferences).length ? preferences : undefined,
    options: Object.keys(options).length ? options : undefined,
  })
}

const parseCanvases = (value: unknown): Record<string, CanvasEntry> => {
  if (!isRecord(value)) return {}
  return Object.fromEntries(
    Object.entries(value)
      .map(([canvasId, entry]) => [canvasId, parseEntry(entry)] as const)
      .filter(([, entry]) => Object.keys(entry).length > 0)
  )
}

export const parseCanvasStore = (raw: string | null): CanvasStore => {
  if (!raw) return EMPTY_CANVAS_STORE
  try {
    const value: unknown = JSON.parse(raw)
    if (!isRecord(value) || value.version !== CANVAS_STORE_VERSION)
      return EMPTY_CANVAS_STORE
    return {
      version: CANVAS_STORE_VERSION,
      applyToAll: value.applyToAll === true,
      shared: parsePreferences(value.shared),
      canvases: parseCanvases(value.canvases),
    }
  } catch {
    return EMPTY_CANVAS_STORE
  }
}
