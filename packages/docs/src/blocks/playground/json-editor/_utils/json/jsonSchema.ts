import { z } from 'zod'
import { classNameSchema } from '@/blocks/playground/class-input/_utils/classes'
import { closestKey } from './closestKey'
import { typesForKey, type JsonRules } from './jsonRules'
import {
  describeType,
  describeTypes,
  jsonTypeOf,
  type JsonType,
} from './jsonTypes'

export type ClassKeyCheck = (key: string) => boolean

const isStoryValue = (value: unknown) => {
  const type = jsonTypeOf(value)
  return type === 'jsx' || type === 'function'
}

const storyValueSchema = z.custom<unknown>(isStoryValue)

const TYPE_SCHEMAS: Record<JsonType, z.ZodType> = {
  string: z.string(),
  number: z.number(),
  boolean: z.boolean(),
  array: z.array(z.unknown()),
  object: z.record(z.string(), z.unknown()),
}

const unknownKeyMessage = (key: string, rules: JsonRules) => {
  const suggestion = closestKey(key, rules.keys)
  if (suggestion)
    return `"${key}" is not a known key. Did you mean "${suggestion}"?`
  return `"${key}" is not a known key. Use one of ${rules.keys.join(', ')}`
}

const typedSchema = (key: string, types: JsonType[] | undefined) => {
  if (!types) return z.unknown()
  return z.union([storyValueSchema, ...types.map(type => TYPE_SCHEMAS[type])], {
    error: issue =>
      `"${key}" must be ${describeTypes(types)}, got ${describeType(jsonTypeOf(issue.input))}`,
  })
}

const entrySchema = (
  key: string,
  rules: JsonRules,
  isClassKey: ClassKeyCheck
) => {
  if (rules.strictKeys && rules.keys.length && !rules.keys.includes(key))
    return z.never({ error: unknownKeyMessage(key, rules) })
  const options = rules.keyOptions[key]
  const holdsClasses = isClassKey(key)
  return typedSchema(key, typesForKey(rules, key)).superRefine(
    (value, context) => {
      if (typeof value !== 'string') return
      if (options && !options.includes(value)) {
        context.addIssue({
          code: 'custom',
          message: `"${key}" must be one of ${options.join(', ')}`,
        })
        return
      }
      if (!holdsClasses) return
      const result = classNameSchema.safeParse(value)
      if (!result.success)
        result.error.issues.forEach(issue =>
          context.addIssue({ code: 'custom', message: issue.message })
        )
    }
  )
}

export const recordSchema = (
  record: Record<string, unknown>,
  rules: JsonRules,
  isClassKey: ClassKeyCheck
) =>
  z.object(
    Object.fromEntries(
      Object.keys(record).map(key => [key, entrySchema(key, rules, isClassKey)])
    )
  )

export const rootSchema = (isList: boolean) =>
  isList
    ? z.array(z.unknown(), {
        error: 'Expected an array of items, like [ ... ]',
      })
    : z.record(z.string(), z.unknown(), {
        error: 'Expected an object, like { ... }',
      })
