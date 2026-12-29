import { holdsClasses } from '@/blocks/playground/class-input/_utils/classes'

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

const classesIn = (text: string) => text.split(/\s+/).filter(Boolean)

const collectFrom = (
  value: unknown,
  propName: string,
  key: string | undefined,
  found: Set<string>
) => {
  if (typeof value === 'string') {
    if (holdsClasses(propName, key))
      classesIn(value).forEach(name => found.add(name))
    return
  }
  if (Array.isArray(value)) {
    value.forEach(item => collectFrom(item, propName, key, found))
    return
  }
  if (!isRecord(value)) return
  Object.entries(value).forEach(([childKey, child]) =>
    collectFrom(child, propName, childKey, found)
  )
}

export const collectClasses = (args: Record<string, unknown>): string[] => {
  const found = new Set<string>()
  Object.entries(args).forEach(([propName, value]) =>
    collectFrom(value, propName, undefined, found)
  )
  return [...found].sort()
}
