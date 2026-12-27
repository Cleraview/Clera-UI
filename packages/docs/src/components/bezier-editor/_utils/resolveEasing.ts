import {
  parseBezier,
  type BezierPoints,
} from '@/components/bezier-editor/_utils/cubicBezier'

const CSS_VARIABLE = /^var\(\s*(--[\w-]+)\s*(?:,[^)]*)?\)$/

export const variableOf = (value: string) =>
  CSS_VARIABLE.exec(value.trim())?.[1] ?? null

export const resolveEasing = (
  value: string,
  root: Element | null
): BezierPoints | null => {
  const variable = variableOf(value)
  if (!variable) return parseBezier(value)
  if (!root) return null
  const resolved = getComputedStyle(root).getPropertyValue(variable)
  return resolved ? parseBezier(resolved) : null
}
