export type PlaygroundControlKind =
  | 'boolean'
  | 'select'
  | 'radio'
  | 'text'
  | 'number'
  | 'color'
  | 'json'

export interface PlaygroundArgType {
  name?: string
  description?: string
  control?: string | false | { type?: string; disable?: boolean } | null
  options?: readonly unknown[]
  labels?: Record<string, string>
  action?: string
  table?: {
    disable?: boolean
    type?: { summary?: string }
    defaultValue?: { summary?: string }
  }
}

export interface PlaygroundCodeValue {
  jsx: string
  imports?: string[]
}

export interface PlaygroundActionCode {
  handler: string
  hooks?: string[]
  guard?: string
  imports?: string[]
}

export interface PlaygroundCodeConfig {
  component?: string
  importPath?: string
  props?: Record<string, Record<string, PlaygroundCodeValue | null>>
}

export interface BuildPlaygroundCodeInput {
  component: string
  args: Record<string, unknown>
  argTypes: Record<string, PlaygroundArgType>
  code?: PlaygroundCodeConfig
  actions?: Record<string, PlaygroundActionCode | undefined>
}

const CONTROL_KINDS: Record<string, PlaygroundControlKind> = {
  boolean: 'boolean',
  select: 'select',
  'multi-select': 'json',
  radio: 'radio',
  'inline-radio': 'radio',
  check: 'json',
  'inline-check': 'json',
  text: 'text',
  date: 'text',
  number: 'number',
  range: 'number',
  color: 'color',
  object: 'json',
  file: 'json',
}

export const controlType = (argType: PlaygroundArgType): string | undefined => {
  const { control } = argType
  if (!control) return undefined
  return typeof control === 'string' ? control : control.type
}

export const resolveControl = (
  argType: PlaygroundArgType
): PlaygroundControlKind | null => {
  if (argType.table?.disable || argType.action) return null
  if (
    argType.control === false ||
    (typeof argType.control === 'object' && argType.control?.disable)
  )
    return null
  const type = controlType(argType)
  if (!type) return argType.options?.length ? 'select' : null
  const kind = CONTROL_KINDS[type] ?? 'json'
  if (
    kind === 'json' &&
    /ReactNode|ReactElement|JSX/.test(argType.table?.type?.summary ?? '')
  )
    return null
  return kind
}

export const isActionArg = (name: string, argType: PlaygroundArgType) =>
  !argType.table?.disable && (Boolean(argType.action) || /^on[A-Z]/.test(name))

const stripQuotes = (value: string) => value.replace(/^(['"`])(.*)\1$/, '$2')

export const parseDefault = (summary?: string): unknown => {
  if (summary === undefined) return undefined
  const trimmed = summary.trim()
  if (trimmed === '' || trimmed === '""' || trimmed === "''") return ''
  if (trimmed === 'undefined') return undefined
  if (trimmed === 'null') return null
  if (trimmed === 'true') return true
  if (trimmed === 'false') return false
  if (/^-?\d+(\.\d+)?$/.test(trimmed)) return Number(trimmed)
  return stripQuotes(trimmed)
}

const isEmpty = (value: unknown) =>
  value === undefined || value === null || value === ''

export const isDefaultValue = (value: unknown, argType?: PlaygroundArgType) => {
  const fallback = parseDefault(argType?.table?.defaultValue?.summary)
  if (isEmpty(value)) return true
  if (typeof value === 'boolean' && fallback === undefined) return !value
  return value === fallback
}

const decodeEntities = (text: string) =>
  text
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&')

export const plainText = (html = '') =>
  decodeEntities(html.replace(/<[^>]+>/g, ''))
    .replace(/\s+/g, ' ')
    .trim()

export const splitDescription = (html = '') => {
  const full = plainText(html)
  const match = full.match(/^(.+?[.!?])(\s|$)/)
  const short = match ? match[1] : full
  return { short, full, truncated: short.length < full.length }
}

const isElementLike = (value: unknown) =>
  typeof value === 'object' &&
  value !== null &&
  '$$typeof' in (value as Record<string, unknown>)

const formatProp = (name: string, value: unknown): string | null => {
  if (typeof value === 'boolean') return value ? name : `${name}={false}`
  if (typeof value === 'number') return `${name}={${value}}`
  if (typeof value === 'string')
    return /["\n\\{}]/.test(value)
      ? `${name}={${JSON.stringify(value)}}`
      : `${name}="${value}"`
  if (typeof value === 'function' || isElementLike(value)) return null
  if (typeof value === 'object' && value !== null)
    return `${name}={${JSON.stringify(value)}}`
  return null
}

const IMPORT_PATTERN = /^import\s+\{\s*([^}]+?)\s*\}\s+from\s+['"]([^'"]+)['"]/

export const mergeImports = (lines: string[]): string[] => {
  const named = new Map<string, Set<string>>()
  const others: string[] = []
  lines.forEach(line => {
    const match = line.match(IMPORT_PATTERN)
    if (!match) {
      if (!others.includes(line)) others.push(line)
      return
    }
    const [, names, source] = match
    const set = named.get(source) ?? new Set<string>()
    names.split(',').forEach(item => set.add(item.trim()))
    named.set(source, set)
  })
  const rank = (source: string) =>
    source === 'react' ? 0 : source.startsWith('@clera/') ? 1 : 2
  const sorted = [...named.entries()].sort(
    ([a], [b]) => rank(a) - rank(b) || a.localeCompare(b)
  )
  return [
    ...sorted.map(
      ([source, names]) =>
        `import { ${[...names].join(', ')} } from '${source}'`
    ),
    ...others,
  ]
}

export const buildPlaygroundCode = ({
  component,
  args,
  argTypes,
  code = {},
  actions = {},
}: BuildPlaygroundCodeInput): string => {
  const name = code.component ?? component
  const imports = [
    `import { ${name} } from '${code.importPath ?? '@clera/ui'}'`,
  ]
  const hooks: string[] = []
  const guards: string[] = []
  const props: string[] = []
  const handlers: string[] = []

  const keys = [
    ...Object.keys(argTypes),
    ...Object.keys(args).filter(key => !(key in argTypes)),
  ]

  keys.forEach(key => {
    const argType = argTypes[key] ?? {}
    const action = actions[key]
    if (action) {
      imports.push(...(action.imports ?? []))
      hooks.push(...(action.hooks ?? []))
      if (action.guard) guards.push(action.guard)
      handlers.push(`${key}={${action.handler}}`)
      return
    }
    const value = args[key]
    const mapped = code.props?.[key]
    if (mapped && typeof value === 'string' && value in mapped) {
      const entry = mapped[value]
      if (!entry) return
      imports.push(...(entry.imports ?? []))
      props.push(`${key}={${entry.jsx}}`)
      return
    }
    if (isDefaultValue(value, argType)) return
    const formatted = formatProp(key, value)
    if (formatted) props.push(formatted)
  })

  const attributes = [...props, ...handlers]
  const indent = (lines: string[], depth: number) =>
    lines.map(line => `${' '.repeat(depth)}${line}`)
  const jsx =
    attributes.length === 0
      ? [`<${name} />`]
      : [`<${name}`, ...indent(attributes, 2), '/>']
  const setup = [[...new Set(hooks)], [...new Set(guards)]].filter(
    block => block.length > 0
  )
  const body = [
    ...setup.flatMap(block => [...indent(block, 2), '']),
    '  return (',
    ...indent(jsx, 4),
    '  )',
  ]

  return [
    ...mergeImports(imports),
    '',
    `export function ${name}Example() {`,
    ...body,
    '}',
    '',
  ].join('\n')
}

const describeValue = (value: unknown): string => {
  if (value === undefined) return 'undefined'
  if (typeof value === 'function') return 'function'
  if (typeof value === 'object' && value !== null) {
    const record = value as Record<string, unknown>
    if (typeof record.type === 'string' && 'target' in record) {
      const kind = record.constructor?.name
      return `${kind && kind !== 'Object' ? kind : 'Event'} ${record.type}`
    }
    try {
      return JSON.stringify(value)
    } catch {
      return Object.prototype.toString.call(value)
    }
  }
  return JSON.stringify(value)
}

export const summarizePayload = (payload: unknown[], max = 120) => {
  const text = payload.length
    ? payload.map(describeValue).join(', ')
    : 'no arguments'
  return text.length > max ? `${text.slice(0, max - 1)}…` : text
}
