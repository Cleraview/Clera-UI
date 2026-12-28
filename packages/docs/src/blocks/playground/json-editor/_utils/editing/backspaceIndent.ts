import { INDENT, lineStartAt, type Selection, type TextEdit } from './textEdit'

export const backspaceIndent = (
  text: string,
  { start, end }: Selection
): TextEdit | null => {
  if (start !== end) return null
  const lineStart = lineStartAt(text, start)
  const before = text.slice(lineStart, start)
  if (!before.length || before.trim().length) return null
  const width = before.length % INDENT.length || INDENT.length
  const from = start - width
  return { from, to: start, insert: '', selection: { start: from, end: from } }
}
