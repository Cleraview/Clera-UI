import {
  describeReadOnly,
  kindOf,
  type Path,
} from '@editor/utils/playground/playgroundFields'

export type StoryValues = Map<string, unknown>

export interface StoryValueIssue {
  path: Path
  message: string
}

const JSX_PREFIX = '$jsx '
const FUNCTION_PREFIX = '$fn '

const isStoryValue = (value: unknown) => {
  const kind = kindOf(value)
  return kind === 'element' || kind === 'function' || kind === 'other'
}

const markerFor = (value: unknown, storyValues: StoryValues) => {
  const prefix = kindOf(value) === 'function' ? FUNCTION_PREFIX : JSX_PREFIX
  const base = `${prefix}${describeReadOnly(value)}`
  let marker = base
  let copy = 2
  while (storyValues.has(marker) && storyValues.get(marker) !== value)
    marker = `${base} #${copy++}`
  return marker
}

export const isStoryMarker = (value: unknown): value is string =>
  typeof value === 'string' &&
  (value.startsWith(JSX_PREFIX) || value.startsWith(FUNCTION_PREFIX))

export const toEditorValue = (
  value: unknown,
  storyValues: StoryValues
): unknown => {
  if (isStoryValue(value)) {
    const marker = markerFor(value, storyValues)
    storyValues.set(marker, value)
    return marker
  }
  if (Array.isArray(value))
    return value.map(item => toEditorValue(item, storyValues))
  if (kindOf(value) === 'object')
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>)
        .filter(([, entry]) => entry !== undefined)
        .map(([key, entry]) => [key, toEditorValue(entry, storyValues)])
    )
  return value
}

export const fromEditorValue = (
  value: unknown,
  storyValues: StoryValues,
  path: Path = [],
  issues: StoryValueIssue[] = []
): { value: unknown; issues: StoryValueIssue[] } => {
  const restore = (entry: unknown, entryPath: Path): unknown => {
    if (isStoryMarker(entry)) {
      if (storyValues.has(entry)) return storyValues.get(entry)
      issues.push({
        path: entryPath,
        message: `${entry} is not a value from this story. Values starting with $jsx or $fn can be moved or removed, not changed`,
      })
      return entry
    }
    if (Array.isArray(entry))
      return entry.map((item, index) => restore(item, [...entryPath, index]))
    if (kindOf(entry) === 'object')
      return Object.fromEntries(
        Object.entries(entry as Record<string, unknown>).map(([key, item]) => [
          key,
          restore(item, [...entryPath, key]),
        ])
      )
    return entry
  }
  return { value: restore(value, path), issues }
}

export const formatJson = (value: unknown) =>
  value === undefined ? '' : JSON.stringify(value, null, 2)
