import type { KnownField } from '@editor/utils/playground/playgroundFields'
import {
  JSON_TYPES,
  isJsonType,
  typesForKey,
  type JsonRules,
  type JsonType,
} from './json'

export const keyTypes = (
  rules: JsonRules,
  known: KnownField[],
  key: string
): JsonType[] => {
  const ruled = typesForKey(rules, key)
  if (ruled) return ruled
  const kind = known.find(field => field.key === key)?.kind
  return kind && isJsonType(kind) ? [kind] : [...JSON_TYPES]
}
