import { isValidElement } from 'react'

const containsElement = (value: unknown, seen: Set<unknown>): boolean => {
  if (isValidElement(value)) return true
  if (value === null || typeof value !== 'object' || seen.has(value))
    return false
  seen.add(value)
  return Object.values(value).some(item => containsElement(item, seen))
}

export const toFrameArgs = (args: Record<string, unknown>) =>
  Object.fromEntries(
    Object.entries(args).filter(
      ([, value]) => !containsElement(value, new Set())
    )
  )
