import {
  INDENT,
  leadingSpaces,
  lineEndAt,
  lineStartAt,
  type Selection,
  type TextEdit,
} from './textEdit'

const selectedBlock = (text: string, { start, end }: Selection) => {
  const lastOffset = end > start && text[end - 1] === '\n' ? end - 1 : end
  const from = lineStartAt(text, start)
  const to = lineEndAt(text, lastOffset)
  return { from, to, lines: text.slice(from, to).split('\n') }
}

const spansLines = (text: string, { start, end }: Selection) =>
  text.slice(start, end).includes('\n')

export const indentLines = (text: string, selection: Selection): TextEdit => {
  if (!spansLines(text, selection)) {
    const column = selection.start - lineStartAt(text, selection.start)
    const width = INDENT.length - (column % INDENT.length)
    const insert = ' '.repeat(width)
    const caret = selection.start + width
    return {
      from: selection.start,
      to: selection.end,
      insert,
      selection: { start: caret, end: caret },
    }
  }
  const { from, to, lines } = selectedBlock(text, selection)
  const insert = lines
    .map(line => (line.length ? `${INDENT}${line}` : line))
    .join('\n')
  return {
    from,
    to,
    insert,
    selection: { start: from, end: from + insert.length },
  }
}

const outdentLine = (line: string) =>
  line.slice(Math.min(leadingSpaces(line).length, INDENT.length))

export const outdentLines = (text: string, selection: Selection): TextEdit => {
  const { from, to, lines } = selectedBlock(text, selection)
  const insert = lines.map(outdentLine).join('\n')
  if (spansLines(text, selection))
    return {
      from,
      to,
      insert,
      selection: { start: from, end: from + insert.length },
    }
  const removed = lines[0].length - insert.length
  const caret = Math.max(from, selection.start - removed)
  return { from, to, insert, selection: { start: caret, end: caret } }
}
