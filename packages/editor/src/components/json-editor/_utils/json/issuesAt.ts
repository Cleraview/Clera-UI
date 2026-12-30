import { pathKey, type JsonIssue } from './parseJson'
import type { Path } from '@editor/utils/playground/playgroundFields'

export const issuesAt = (issues: JsonIssue[], path: Path): string[] => {
  const key = pathKey(path)
  return issues
    .filter(issue => issue.path && pathKey(issue.path) === key)
    .map(issue => issue.message)
}
