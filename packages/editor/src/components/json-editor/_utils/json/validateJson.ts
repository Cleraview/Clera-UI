import { kindOf, type Path } from '@editor/utils/playground/playgroundFields'
import { recordSchema, rootSchema, type ClassKeyCheck } from './jsonSchema'
import type { JsonRules } from './jsonRules'

export interface JsonRuleIssue {
  path: Path
  message: string
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  kindOf(value) === 'object'

const toPath = (segments: PropertyKey[]): Path =>
  segments.map(segment =>
    typeof segment === 'number' ? segment : String(segment)
  )

const checkRecord = (
  record: Record<string, unknown>,
  rules: JsonRules,
  isClassKey: ClassKeyCheck,
  base: Path
): JsonRuleIssue[] => {
  const result = recordSchema(record, rules, isClassKey).safeParse(record)
  if (result.success) return []
  return result.error.issues.map(issue => ({
    path: [...base, ...toPath(issue.path)],
    message: issue.message,
  }))
}

const neverClasses: ClassKeyCheck = () => false

export const validateJson = (
  value: unknown,
  rules: JsonRules,
  isList: boolean,
  isClassKey: ClassKeyCheck = neverClasses
): JsonRuleIssue[] => {
  const root = rootSchema(isList).safeParse(value)
  if (!root.success)
    return root.error.issues.map(issue => ({
      path: [],
      message: issue.message,
    }))
  if (Array.isArray(value))
    return value.flatMap((item, index) =>
      isRecord(item) ? checkRecord(item, rules, isClassKey, [index]) : []
    )
  return isRecord(value) ? checkRecord(value, rules, isClassKey, []) : []
}
