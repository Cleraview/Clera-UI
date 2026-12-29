import { isJsonType, type JsonType } from './jsonTypes'

export interface InferredJsonRules {
  keys: string[]
  strictKeys: boolean
  valueTypes?: JsonType[]
  keyTypes: Record<string, JsonType[]>
}

const EMPTY: InferredJsonRules = { keys: [], strictKeys: false, keyTypes: {} }

const RECORD = /^(?:Partial<)?Record<(.+?),\s*([^<>]+?)>>?$/
const OBJECT_ENTRY =
  /^\s*(?:readonly\s+)?["']?([\w$-]+)["']?\??\s*:\s*(.+?)\s*$/
const STRING_LITERAL = /^\s*['"]([^'"]+)['"]\s*$/

const toTypes = (summary: string): JsonType[] | undefined => {
  const parts = summary.split('|').map(part => part.trim())
  if (parts.every(part => STRING_LITERAL.test(part))) return ['string']
  if (parts.every(part => /\[\]$|^Array<.+>$/.test(part))) return ['array']
  if (!parts.every(isJsonType)) return undefined
  return [...new Set(parts as JsonType[])]
}

const literalKeys = (summary: string) => {
  const parts = summary.split('|')
  const keys = parts.map(part => STRING_LITERAL.exec(part)?.[1])
  return keys.every(Boolean) ? (keys as string[]) : undefined
}

const fromRecord = (match: RegExpExecArray): InferredJsonRules => {
  const keys = literalKeys(match[1])
  return {
    keys: keys ?? [],
    strictKeys: Boolean(keys),
    valueTypes: toTypes(match[2]),
    keyTypes: {},
  }
}

const OPENERS = '{[(<'
const CLOSERS = '}])>'

const splitTopLevel = (body: string) => {
  const parts: string[] = []
  let depth = 0
  let current = ''
  for (const char of body) {
    if (OPENERS.includes(char)) depth++
    if (CLOSERS.includes(char) && !(char === '>' && current.endsWith('=')))
      depth--
    if (depth === 0 && (char === ',' || char === ';')) {
      parts.push(current)
      current = ''
    } else current += char
  }
  return [...parts, current]
}

const fromObjectLiteral = (body: string): InferredJsonRules => {
  const entries = splitTopLevel(body)
    .map(entry => OBJECT_ENTRY.exec(entry))
    .filter((entry): entry is RegExpExecArray => entry !== null)
  const keyTypes: Record<string, JsonType[]> = {}
  entries.forEach(([, key, summary]) => {
    const types = toTypes(summary)
    if (types) keyTypes[key] = types
  })
  return {
    keys: entries.map(([, key]) => key),
    strictKeys: entries.length > 0,
    keyTypes,
  }
}

const itemSummary = (summary: string) =>
  /^(\{[\s\S]*\})\[\]$/.exec(summary)?.[1] ??
  /^Array<(\{[\s\S]*\})>$/.exec(summary)?.[1]

export const inferJsonRules = (typeSummary?: string): InferredJsonRules => {
  const trimmed = typeSummary?.trim()
  if (!trimmed) return EMPTY
  const summary = itemSummary(trimmed) ?? trimmed
  const record = RECORD.exec(summary)
  if (record) return fromRecord(record)
  const objectLiteral = /^\{([\s\S]*)\}$/.exec(summary)
  if (objectLiteral) return fromObjectLiteral(objectLiteral[1])
  return EMPTY
}
