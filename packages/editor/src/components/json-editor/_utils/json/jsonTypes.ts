import {
  kindOf,
  type JsonType,
} from '@editor/utils/playground/playgroundFields'

export type { JsonType }

export type JsonValueType = JsonType | 'null' | 'jsx' | 'function' | 'empty'

export const JSON_TYPES: readonly JsonType[] = [
  'string',
  'number',
  'boolean',
  'array',
  'object',
]

export const JSON_TYPE_LABELS: Record<JsonValueType, string> = {
  string: 'String',
  number: 'Number',
  boolean: 'Boolean',
  array: 'Array',
  object: 'Object',
  null: 'Null',
  jsx: 'JSX',
  function: 'Function',
  empty: 'Empty',
}

export const isJsonType = (value: string): value is JsonType =>
  (JSON_TYPES as readonly string[]).includes(value)

export const jsonTypeOf = (value: unknown): JsonValueType => {
  if (value === null) return 'null'
  const kind = kindOf(value)
  if (kind === 'element') return 'jsx'
  if (kind === 'function') return 'function'
  if (kind === 'other') return 'object'
  return kind
}

export const blankOfType = (type: JsonType): unknown => {
  switch (type) {
    case 'number':
      return 0
    case 'boolean':
      return false
    case 'array':
      return []
    case 'object':
      return {}
    default:
      return ''
  }
}

const numberFrom = (value: unknown) => {
  const parsed = Number(value)
  return typeof value === 'string' && value.trim() && !Number.isNaN(parsed)
    ? parsed
    : 0
}

export const convertToType = (value: unknown, type: JsonType): unknown => {
  if (jsonTypeOf(value) === type) return value
  if (
    type === 'string' &&
    (typeof value === 'number' || typeof value === 'boolean')
  )
    return String(value)
  if (type === 'number') return numberFrom(value)
  if (type === 'boolean') return value === 'true'
  return blankOfType(type)
}

const ARTICLES: Partial<Record<JsonValueType, string>> = {
  array: 'an array',
  object: 'an object',
  empty: 'nothing',
  null: 'null',
  jsx: 'JSX',
  function: 'a function',
}

export const describeType = (type: JsonValueType) =>
  ARTICLES[type] ?? `a ${type}`

export const describeTypes = (types: readonly JsonType[]) => {
  const described = types.map(describeType)
  if (described.length < 2) return described.join('')
  return `${described.slice(0, -1).join(', ')} or ${described.at(-1)}`
}
