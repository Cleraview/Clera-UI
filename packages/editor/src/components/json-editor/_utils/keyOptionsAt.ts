import {
  getIn,
  type Path,
  type PlaygroundFieldsConfig,
} from '@editor/utils/playground/playgroundFields'
import { addableFields, presentKeys } from './objectFieldKeys'
import { keyTypes } from './keyTypes'
import type { JsonRules, JsonType } from './json'

export interface KeyOption {
  key: string
  types: JsonType[]
}

interface KeyOptionsContext {
  draft: unknown
  path: Path
  fields: PlaygroundFieldsConfig
  rules: JsonRules
  isList: boolean
  currentKey?: string
}

const siblingsOf = (draft: unknown, path: Path, container: unknown) => {
  const parent = path.length ? getIn(draft, path.slice(0, -1)) : undefined
  return Array.isArray(parent) ? parent : [container]
}

export const keyOptionsAt = ({
  draft,
  path,
  fields,
  rules,
  isList,
  currentKey,
}: KeyOptionsContext): KeyOption[] => {
  const container = getIn(draft, path)
  if (Array.isArray(container)) return []
  const present = presentKeys(container).filter(key => key !== currentKey)
  const known = addableFields(
    siblingsOf(draft, path, container),
    fields,
    present
  )
  const isRecord = path.length === (isList ? 1 : 0)
  const keys = [
    ...new Set([
      ...known.map(field => field.key),
      ...(isRecord ? rules.keys : []),
    ]),
  ].filter(key => !present.includes(key))
  return keys.map(key => ({ key, types: keyTypes(rules, known, key) }))
}
