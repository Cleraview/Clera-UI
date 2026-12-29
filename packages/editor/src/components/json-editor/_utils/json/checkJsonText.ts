import { parseJson, positionOf, type JsonIssue } from './parseJson'
import { fromEditorValue, type StoryValues } from './storyValues'
import { validateJson } from './validateJson'
import type { ClassKeyCheck } from './jsonSchema'
import type { JsonRules } from './jsonRules'

export interface JsonTextCheck {
  isParsed: boolean
  value: unknown
  issues: JsonIssue[]
}

const byPosition = (left: JsonIssue, right: JsonIssue) =>
  left.line - right.line || left.column - right.column

export const checkJsonText = (
  text: string,
  rules: JsonRules,
  isList: boolean,
  storyValues: StoryValues,
  isClassKey?: ClassKeyCheck
): JsonTextCheck => {
  const parsed = parseJson(text)
  if (parsed.error)
    return { isParsed: false, value: undefined, issues: [parsed.error] }
  const restored = fromEditorValue(parsed.value, storyValues)
  const issues = [
    ...restored.issues,
    ...validateJson(restored.value, rules, isList, isClassKey),
  ]
    .map(issue => ({
      ...positionOf(parsed.positions, issue.path),
      path: issue.path,
      message: issue.message,
    }))
    .sort(byPosition)
  return { isParsed: true, value: restored.value, issues }
}
