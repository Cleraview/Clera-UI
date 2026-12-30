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
  mapping?: Record<string, unknown>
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
  bind?: Record<string, string>
  hooks?: string[]
  guard?: string
  imports?: string[]
}

export interface PlaygroundCodeWrap {
  before: string[]
  after: string[]
}

export interface PlaygroundCodeConfig {
  component?: string
  importPath?: string
  imports?: string[]
  hooks?: string[]
  props?: Record<string, Record<string, PlaygroundCodeValue | null>>
  bind?: Record<string, string>
  skip?: string[]
  children?: string[]
  wrap?: PlaygroundCodeWrap
  template?: (args: Record<string, unknown>) => string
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

const controlType = (argType: PlaygroundArgType): string | undefined => {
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

const parseJsonDefault = (summary: string): unknown => {
  try {
    return JSON.parse(summary)
  } catch {
    return summary
  }
}

export const parseDefault = (summary?: string): unknown => {
  if (summary === undefined) return undefined
  const trimmed = summary.trim()
  if (trimmed === '' || trimmed === '""' || trimmed === "''") return ''
  if (trimmed === 'undefined') return undefined
  if (trimmed === 'null') return null
  if (trimmed === 'true') return true
  if (trimmed === 'false') return false
  if (/^-?\d+(\.\d+)?$/.test(trimmed)) return Number(trimmed)
  if (/^[[{]/.test(trimmed)) return parseJsonDefault(trimmed)
  return stripQuotes(trimmed)
}

const isEmpty = (value: unknown) =>
  value === undefined || value === null || value === ''

export const isDefaultValue = (value: unknown, argType?: PlaygroundArgType) => {
  const summary = argType?.table?.defaultValue?.summary
  const fallback = parseDefault(summary)
  if (isEmpty(value)) return true
  if (typeof value === 'object' && summary)
    return (
      JSON.stringify(value).replace(/\s/g, '') ===
      summary.replace(/'/g, '"').replace(/\s/g, '')
    )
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

const stripTags = (html: string) => {
  let previous = ''
  let current = html
  while (current !== previous) {
    previous = current
    current = current.replace(/<[^<>]*>/g, '')
  }
  return current
}

const plainText = (html = '') =>
  decodeEntities(stripTags(html)).replace(/\s+/g, ' ').trim()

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

const IDENTIFIER = /^[A-Za-z_$][\w$]*$/

const quote = (text: string) =>
  /['\\\n]/.test(text) ? JSON.stringify(text) : `'${text}'`

const COMPONENT_NAME = /^[A-Z][\w$]*$/

const INLINE_LIMIT = 60

const componentName = (value: unknown) => {
  if (typeof value !== 'function') return null
  const named = value as { displayName?: string; name?: string }
  const name = named.displayName || named.name || ''
  return COMPONENT_NAME.test(name) ? name : null
}

const printable = (value: unknown) =>
  value !== undefined &&
  !isElementLike(value) &&
  (typeof value !== 'function' || componentName(value) !== null)

const wrapParts = (
  parts: string[],
  depth: number,
  [open, close]: [string, string],
  spaced: boolean
) => {
  if (!parts.length) return `${open}${close}`
  const inline = spaced
    ? `${open} ${parts.join(', ')} ${close}`
    : `${open}${parts.join(', ')}${close}`
  if (inline.length <= INLINE_LIMIT && !inline.includes('\n')) return inline
  const pad = '  '.repeat(depth + 1)
  return `${open}\n${parts.map(part => `${pad}${part}`).join(',\n')},\n${'  '.repeat(depth)}${close}`
}

const toLiteral = (value: unknown, depth = 0): string => {
  if (typeof value === 'string') return quote(value)
  if (typeof value === 'function') return componentName(value) ?? 'undefined'
  if (Array.isArray(value))
    return wrapParts(
      value.filter(printable).map(item => toLiteral(item, depth + 1)),
      depth,
      ['[', ']'],
      false
    )
  if (typeof value === 'object' && value !== null)
    return wrapParts(
      Object.entries(value)
        .filter(([, item]) => printable(item))
        .map(
          ([key, item]) =>
            `${IDENTIFIER.test(key) ? key : JSON.stringify(key)}: ${toLiteral(item, depth + 1)}`
        ),
      depth,
      ['{', '}'],
      true
    )
  return value === undefined ? 'undefined' : JSON.stringify(value)
}

const literal = (value: unknown) =>
  value === undefined ? 'undefined' : toLiteral(value)

const formatProp = (name: string, value: unknown): string | null => {
  if (typeof value === 'boolean') return value ? name : `${name}={false}`
  if (typeof value === 'number') return `${name}={${value}}`
  if (
    typeof value === 'string' &&
    value.includes('\n') &&
    !/[`\\]|\$\{/.test(value)
  )
    return `${name}={\`${value}\`}`
  if (typeof value === 'string')
    return /["\n\\{}]/.test(value)
      ? `${name}={${JSON.stringify(value)}}`
      : `${name}="${value}"`
  if (typeof value === 'function' || isElementLike(value)) return null
  if (typeof value === 'object' && value !== null)
    return `${name}={${toLiteral(value)}}`
  return null
}

const IMPORT_PATTERN =
  /^import\s+(type\s+)?\{\s*([^}]+?)\s*\}\s+from\s+['"]([^'"]+)['"]/

export const mergeImports = (lines: string[]): string[] => {
  const named = new Map<string, Set<string>>()
  const others: string[] = []
  lines.forEach(line => {
    const match = line.match(IMPORT_PATTERN)
    if (!match) {
      if (!others.includes(line)) others.push(line)
      return
    }
    const [, typeOnly, names, source] = match
    const set = named.get(source) ?? new Set<string>()
    names
      .split(',')
      .map(item => item.trim())
      .filter(Boolean)
      .forEach(item =>
        set.add(typeOnly && !item.startsWith('type ') ? `type ${item}` : item)
      )
    named.set(source, set)
  })
  const rank = (source: string) =>
    source === 'react' ? 0 : source.startsWith('@clera/') ? 1 : 2
  const sorted = [...named.entries()].sort(
    ([left], [right]) => rank(left) - rank(right) || left.localeCompare(right)
  )
  const bare = (name: string) => name.replace(/^type\s+/, '')
  const format = (source: string, names: Set<string>) => {
    const list = [...names].sort((left, right) =>
      bare(left) < bare(right) ? -1 : bare(left) > bare(right) ? 1 : 0
    )
    const allTypes = list.every(name => name.startsWith('type '))
    return allTypes
      ? `import type { ${list.map(bare).join(', ')} } from '${source}'`
      : `import { ${list.join(', ')} } from '${source}'`
  }
  return [...sorted.map(([source, names]) => format(source, names)), ...others]
}

export const buildPlaygroundCode = ({
  component,
  args,
  argTypes,
  code = {},
  actions = {},
}: BuildPlaygroundCodeInput): string => {
  if (code.template) return code.template(args)
  const name = code.component ?? component
  const imports = [
    "import type { FC } from 'react'",
    `import { ${name} } from '${code.importPath ?? '@clera/ui'}'`,
    ...(code.imports ?? []),
  ]
  const guards: string[] = []
  const props: string[] = []
  const handlers: string[] = []
  let children = code.children ?? []
  const skip = new Set(code.skip ?? [])
  const fill = (line: string) =>
    line.replace(/\{\{(\w+)\}\}/g, (_, key: string) =>
      literal(
        args[key] ?? parseDefault(argTypes[key]?.table?.defaultValue?.summary)
      )
    )
  const hooks: string[] = code.hooks?.length
    ? [code.hooks.map(fill).join('\n')]
    : []

  const keys = [
    ...Object.keys(argTypes),
    ...Object.keys(args).filter(key => !(key in argTypes)),
  ]

  const isOff = (key: string) => {
    const value = args[key]
    const mapped = code.props?.[key]
    return Boolean(
      mapped && typeof value === 'string' && value in mapped && !mapped[value]
    )
  }
  const binds: Record<string, string> = { ...code.bind }
  Object.entries(actions).forEach(([key, action]) => {
    if (action?.bind && !isOff(key)) Object.assign(binds, action.bind)
  })

  const nested = new Map<string, Record<string, unknown>>()

  keys.forEach(key => {
    if (skip.has(key)) return
    const argType = argTypes[key] ?? {}
    const dot = key.indexOf('.')
    if (dot > 0) {
      const value = args[key]
      if (isDefaultValue(value, argType)) return
      const parent = key.slice(0, dot)
      nested.set(parent, { ...nested.get(parent), [key.slice(dot + 1)]: value })
      return
    }
    const action = actions[key]
    if (action && isOff(key)) return
    if (action) {
      imports.push(...(action.imports ?? []))
      if (action.hooks?.length) hooks.push(action.hooks.map(fill).join('\n'))
      if (action.guard) guards.push(action.guard)
      handlers.push(`${key}={${action.handler}}`)
      return
    }
    const bound = binds[key]
    if (bound) {
      props.push(`${key}={${bound}}`)
      return
    }
    const value = args[key]
    const mapped = code.props?.[key]
    if (key === 'children') {
      if (mapped && typeof value === 'string' && value in mapped) {
        const entry = mapped[value]
        imports.push(...(entry?.imports ?? []))
        children = entry ? entry.jsx.split('\n') : []
      } else if (typeof value === 'string' && value !== '')
        children = [/[{}<>]/.test(value) ? `{${JSON.stringify(value)}}` : value]
      return
    }
    if (mapped && typeof value === 'string' && value in mapped) {
      const entry = mapped[value]
      if (!entry) return
      imports.push(...(entry.imports ?? []))
      const text = /^"[^"]*"$/.test(entry.jsx)
        ? `${key}=${entry.jsx}`
        : `${key}={${entry.jsx}}`
      props.push(...text.split('\n'))
      return
    }
    const storyMapping = argType.mapping
    if (storyMapping && typeof value === 'string' && value in storyMapping) {
      const resolved = storyMapping[value]
      if (
        ['string', 'number', 'boolean'].includes(typeof resolved) &&
        !isDefaultValue(resolved, argType)
      ) {
        const formatted = formatProp(key, resolved)
        if (formatted) props.push(formatted)
      }
      return
    }
    if (isDefaultValue(value, argType)) return
    const formatted = formatProp(key, value)
    if (formatted) props.push(...formatted.split('\n'))
  })

  nested.forEach((value, parent) =>
    props.push(...`${parent}={${toLiteral(value)}}`.split('\n'))
  )

  const attributes = [...props, ...handlers]
  const indent = (lines: string[], depth: number) =>
    lines.map(line => `${' '.repeat(depth)}${line}`)
  const close = children.length ? '>' : '/>'
  const open =
    attributes.length === 0
      ? [`<${name}${children.length ? '>' : ' />'}`]
      : [`<${name}`, ...indent(attributes, 2), close]
  const element = children.length
    ? [...open, ...indent(children, 2), `</${name}>`]
    : open
  const jsx = code.wrap
    ? [...code.wrap.before, ...indent(element, 2), ...code.wrap.after]
    : element
  const setup = [
    [...new Set(hooks)].flatMap(block => block.split('\n')),
    [...new Set(guards)],
  ].filter(block => block.length > 0)
  const body = [
    ...setup.flatMap(block => [...indent(block, 2), '']),
    '  return (',
    ...indent(jsx, 4),
    '  )',
  ]

  return [
    ...mergeImports(imports),
    '',
    `export const ${name}Example: FC = () => {`,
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
