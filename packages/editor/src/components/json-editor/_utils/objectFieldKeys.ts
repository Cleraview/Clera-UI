import {
  isEditableKind,
  knownFields,
  type KnownField,
  type PlaygroundFieldsConfig,
} from '@editor/utils/playground/playgroundFields'
import { configFields } from './configFields'

export const presentKeys = (value: unknown): string[] =>
  value && typeof value === 'object'
    ? Object.entries(value)
        .filter(([, entry]) => entry !== undefined)
        .map(([key]) => key)
    : []

const isFirstWithKey = (
  field: KnownField,
  index: number,
  fields: KnownField[]
) => fields.findIndex(other => other.key === field.key) === index

export const addableFields = (
  siblings: unknown[],
  fields: PlaygroundFieldsConfig,
  present: string[]
): KnownField[] =>
  [...knownFields(siblings), ...configFields(fields)]
    .filter(isFirstWithKey)
    .filter(field => !present.includes(field.key))
    .filter(field => isEditableKind(field.kind))
