export type ValueKind =
  | 'string'
  | 'number'
  | 'boolean'
  | 'array'
  | 'object'
  | 'element'
  | 'function'
  | 'other'
  | 'empty'

export type FieldOption = string | { value: string; label: string }

export type JsonType = 'string' | 'number' | 'boolean' | 'array' | 'object'

export interface PlaygroundFieldConfig {
  options?: readonly FieldOption[]
  optionsFrom?: string
  readOnly?: boolean
  kind?: 'string' | 'multiline' | 'number' | 'boolean' | 'tags'
  editor?: 'cubicBezier'
  types?: readonly JsonType[]
}

export interface PlaygroundKeysConfig {
  options: readonly string[]
  strict?: boolean
}

export interface PlaygroundValuesConfig {
  types: readonly JsonType[]
}

export type PlaygroundFieldsConfig = Record<string, PlaygroundFieldConfig> & {
  $template?: Record<string, unknown>
  $self?: PlaygroundFieldConfig
  $keys?: PlaygroundKeysConfig
  $values?: PlaygroundValuesConfig
}

export type Path = (string | number)[]

const isElement = (value: unknown) =>
  typeof value === 'object' &&
  value !== null &&
  '$$typeof' in (value as Record<string, unknown>)

const isPlainObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' &&
  value !== null &&
  !Array.isArray(value) &&
  !isElement(value) &&
  Object.getPrototypeOf(value) === Object.prototype

export const kindOf = (value: unknown): ValueKind => {
  if (value === undefined || value === null) return 'empty'
  if (typeof value === 'string') return 'string'
  if (typeof value === 'number') return 'number'
  if (typeof value === 'boolean') return 'boolean'
  if (typeof value === 'function') return 'function'
  if (Array.isArray(value)) return 'array'
  if (isElement(value)) return 'element'
  if (isPlainObject(value)) return 'object'
  return 'other'
}

export const isEditableKind = (kind: ValueKind) =>
  kind !== 'element' && kind !== 'function' && kind !== 'other'

export const isPrimitiveList = (value: unknown) =>
  Array.isArray(value) &&
  value.every(item => typeof item === 'string' || typeof item === 'number')

type Named = { displayName?: string; name?: string }

const nameOf = (target: unknown) => {
  const named = target as Named | undefined
  return named?.displayName || named?.name || ''
}

export const describeReadOnly = (value: unknown) => {
  if (isElement(value)) {
    const type = (value as { type?: unknown }).type
    const name = typeof type === 'string' ? type : nameOf(type)
    return name ? `<${name} />` : 'JSX'
  }
  if (typeof value === 'function') {
    const name = nameOf(value)
    return name && name !== 'anonymous' ? name : 'Function'
  }
  return String(value)
}

const TITLE_KEYS = ['label', 'title', 'name', 'value', 'id']

export const itemTitle = (item: unknown, index: number) => {
  if (typeof item === 'string' || typeof item === 'number') return String(item)
  if (isPlainObject(item)) {
    for (const key of TITLE_KEYS) {
      const candidate = item[key]
      if (typeof candidate === 'string' && candidate.trim()) return candidate
      if (typeof candidate === 'number') return String(candidate)
      if (isElement(candidate)) return describeReadOnly(candidate)
    }
    const firstText = Object.values(item).find(
      entry => typeof entry === 'string' && entry.trim()
    )
    if (typeof firstText === 'string') return firstText
    if (typeof item.type === 'string') return item.type
  }
  return `Item ${index + 1}`
}

const shortValue = (value: unknown) => {
  const kind = kindOf(value)
  if (kind === 'string') return `"${value}"`
  if (kind === 'array') return `${(value as unknown[]).length} items`
  if (kind === 'object') return '{…}'
  if (!isEditableKind(kind)) return describeReadOnly(value)
  return String(value)
}

export interface ValueSummary {
  count: string
  preview: string
  empty: boolean
}

export const summarizeValue = (value: unknown): ValueSummary => {
  if (Array.isArray(value)) {
    const count = value.length
    return {
      count:
        count === 0 ? 'No items' : `${count} ${count === 1 ? 'item' : 'items'}`,
      preview: value.map((item, index) => itemTitle(item, index)).join(' · '),
      empty: count === 0,
    }
  }
  if (isPlainObject(value)) {
    const entries = Object.entries(value).filter(
      ([, entry]) => entry !== undefined
    )
    return {
      count:
        entries.length === 0
          ? 'No keys set'
          : `${entries.length} ${entries.length === 1 ? 'key' : 'keys'} set`,
      preview: entries
        .map(([key, entry]) => `${key}: ${shortValue(entry)}`)
        .join(' · '),
      empty: entries.length === 0,
    }
  }
  return { count: 'Not set', preview: '', empty: true }
}

export interface KnownField {
  key: string
  kind: ValueKind
  sample: unknown
}

export const knownFields = (items: unknown[]): KnownField[] => {
  const fields = new Map<string, KnownField>()
  items.filter(isPlainObject).forEach(item => {
    Object.entries(item).forEach(([key, value]) => {
      const kind = kindOf(value)
      const known = fields.get(key)
      if (!known || (known.kind === 'empty' && kind !== 'empty'))
        fields.set(key, { key, kind, sample: value })
    })
  })
  return [...fields.values()]
}

const optionValues = (options: readonly FieldOption[] = []) =>
  options.map(option =>
    typeof option === 'string' ? { value: option, label: option } : option
  )

export const resolveOptions = (
  config: PlaygroundFieldConfig | undefined,
  args: Record<string, unknown>
) => {
  if (config?.options) return optionValues(config.options)
  if (!config?.optionsFrom) return undefined
  const source = args[config.optionsFrom]
  if (!Array.isArray(source)) return []
  return source.flatMap(entry => {
    if (typeof entry === 'string') return [{ value: entry, label: entry }]
    if (isPlainObject(entry) && typeof entry.value === 'string')
      return [
        {
          value: entry.value,
          label: typeof entry.label === 'string' ? entry.label : entry.value,
        },
      ]
    return []
  })
}

export const blankFor = (
  field: KnownField,
  config?: PlaygroundFieldConfig
): unknown => {
  const first = config?.options?.[0]
  if (first !== undefined)
    return typeof first === 'string' ? first : first.value
  switch (field.kind) {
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

const isRequired = (key: string, items: unknown[]) => {
  const objects = items.filter(isPlainObject)
  return objects.length > 0 && objects.every(item => item[key] !== undefined)
}

export const newItem = (
  items: unknown[],
  config: PlaygroundFieldsConfig = {}
): unknown => {
  if (config.$template) return cloneDraft(config.$template)
  if (items.length && items.every(item => typeof item === 'string')) return ''
  if (items.length && items.every(item => typeof item === 'number')) return 0
  return Object.fromEntries(
    knownFields(items)
      .filter(field => isEditableKind(field.kind) && field.kind !== 'empty')
      .filter(field => isRequired(field.key, items))
      .map(field => [field.key, blankFor(field, config[field.key])])
  )
}

export const cloneDraft = <T>(value: T): T => {
  if (Array.isArray(value)) return value.map(cloneDraft) as T
  if (isPlainObject(value))
    return Object.fromEntries(
      Object.entries(value).map(([key, entry]) => [key, cloneDraft(entry)])
    ) as T
  return value
}

export const getIn = (root: unknown, path: Path): unknown =>
  path.reduce<unknown>(
    (current, key) =>
      current === undefined || current === null
        ? undefined
        : (current as Record<string | number, unknown>)[key],
    root
  )

export const setIn = (root: unknown, path: Path, value: unknown): unknown => {
  if (!path.length) return value
  const [key, ...rest] = path
  if (Array.isArray(root)) {
    const next = [...root]
    next[key as number] = setIn(root[key as number], rest, value)
    return next
  }
  const base = isPlainObject(root) ? root : {}
  const next = { ...base }
  const child = setIn(base[key as string], rest, value)
  if (child === undefined) delete next[key as string]
  else next[key as string] = child
  return next
}

export const updateList = (
  root: unknown,
  path: Path,
  update: (list: unknown[]) => unknown[]
) => {
  const list = getIn(root, path)
  return setIn(root, path, update(Array.isArray(list) ? list : []))
}

export const moveItem = (list: unknown[], from: number, to: number) => {
  if (to < 0 || to >= list.length) return list
  const next = [...list]
  const [item] = next.splice(from, 1)
  next.splice(to, 0, item)
  return next
}
