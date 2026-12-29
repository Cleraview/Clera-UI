import {
  INDENT,
  leadingSpaces,
  lineStartAt,
  type Selection,
  type TextEdit,
} from './textEdit'

const PAIRS: Record<string, string> = { '{': '}', '[': ']' }

const lastSignificant = (text: string) => text.trimEnd().slice(-1)

export const newlineWithIndent = (
  text: string,
  { start, end }: Selection
): TextEdit => {
  const lineStart = lineStartAt(text, start)
  const before = text.slice(lineStart, start)
  const indent = leadingSpaces(before)
  const opener = lastSignificant(before)
  const closer = PAIRS[opener]
  const after = text.slice(end)
  const trimmedAfter = after.replace(/^ +/, '')
  const isBetweenPair = closer !== undefined && trimmedAfter.startsWith(closer)
  const innerIndent = closer ? `${indent}${INDENT}` : indent
  const to = isBetweenPair ? end + (after.length - trimmedAfter.length) : end
  const insert = isBetweenPair
    ? `\n${innerIndent}\n${indent}`
    : `\n${innerIndent}`
  const caret = start + 1 + innerIndent.length
  return { from: start, to, insert, selection: { start: caret, end: caret } }
}
