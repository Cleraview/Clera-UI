import { inferJsonRules } from './inferJsonRules'
import type {
  FieldOption,
  PlaygroundFieldConfig,
  PlaygroundFieldsConfig,
} from '@editor/utils/playground/playgroundFields'
import type { JsonType } from './jsonTypes'

export interface JsonRules {
  keys: string[]
  strictKeys: boolean
  valueTypes?: JsonType[]
  keyTypes: Record<string, JsonType[]>
  keyOptions: Record<string, string[]>
}

const KIND_TYPES: Record<
  NonNullable<PlaygroundFieldConfig['kind']>,
  JsonType
> = {
  string: 'string',
  multiline: 'string',
  number: 'number',
  boolean: 'boolean',
  tags: 'array',
}

const optionValue = (option: FieldOption) =>
  typeof option === 'string' ? option : option.value

const typesFromConfig = (config: PlaygroundFieldConfig) => {
  if (config.types?.length) return [...config.types]
  if (config.kind) return [KIND_TYPES[config.kind]]
  if (config.options?.length) return ['string' as const]
  return undefined
}

const fieldEntries = (fields: PlaygroundFieldsConfig) =>
  Object.entries(fields)
    .filter(([key]) => !key.startsWith('$'))
    .map(([key, config]) => [key, config as PlaygroundFieldConfig] as const)

export const buildJsonRules = (
  fields: PlaygroundFieldsConfig = {},
  typeSummary?: string
): JsonRules => {
  const inferred = inferJsonRules(typeSummary)
  const keyTypes = { ...inferred.keyTypes }
  const keyOptions: Record<string, string[]> = {}

  fieldEntries(fields).forEach(([key, config]) => {
    const types = typesFromConfig(config)
    if (types) keyTypes[key] = types
    if (config.options?.length)
      keyOptions[key] = config.options.map(optionValue)
  })

  return {
    keys: [
      ...new Set([
        ...(fields.$keys?.options ?? []),
        ...inferred.keys,
        ...fieldEntries(fields)
          .filter(([, config]) => !config.readOnly)
          .map(([key]) => key),
      ]),
    ],
    strictKeys: fields.$keys?.strict ?? inferred.strictKeys,
    valueTypes: fields.$values?.types
      ? [...fields.$values.types]
      : inferred.valueTypes,
    keyTypes,
    keyOptions,
  }
}

export const typesForKey = (
  rules: JsonRules,
  key: string
): JsonType[] | undefined => rules.keyTypes[key] ?? rules.valueTypes
