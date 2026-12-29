import { checkClassToken } from './checkClassName'
import { isKnownClass } from './knownClass'
import type { ClassCatalog } from './classCatalog'

export type ClassTokenStatus = 'plain' | 'invalid' | 'unknown'

export interface ClassTokenPart {
  text: string
  start: number
  status: ClassTokenStatus
}

interface ClassTokenOptions {
  catalog?: ClassCatalog | null
  caret?: number | null
}

const isSpace = (text: string) => /^\s+$/.test(text)

const touchesCaret = (start: number, text: string, caret?: number | null) =>
  caret !== undefined &&
  caret !== null &&
  caret >= start &&
  caret <= start + text.length

const statusOf = (
  text: string,
  start: number,
  { catalog, caret }: ClassTokenOptions
): ClassTokenStatus => {
  if (isSpace(text)) return 'plain'
  if (checkClassToken(text) !== undefined) return 'invalid'
  if (!catalog || touchesCaret(start, text, caret)) return 'plain'
  return isKnownClass(text, catalog) ? 'plain' : 'unknown'
}

export const classTokenParts = (
  value: string,
  options: ClassTokenOptions = {}
): ClassTokenPart[] => {
  let start = 0
  return value
    .split(/(\s+)/)
    .filter(Boolean)
    .map(text => {
      const part = { text, start, status: statusOf(text, start, options) }
      start += text.length
      return part
    })
}

export const unknownClasses = (parts: ClassTokenPart[]) => [
  ...new Set(
    parts.filter(part => part.status === 'unknown').map(part => part.text)
  ),
]
