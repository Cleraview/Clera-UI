export const INDENT = '  '

export interface Selection {
  start: number
  end: number
}

export interface TextEdit {
  from: number
  to: number
  insert: string
  selection: Selection
}

export const applyTextEdit = (text: string, edit: TextEdit) =>
  `${text.slice(0, edit.from)}${edit.insert}${text.slice(edit.to)}`

export const lineStartAt = (text: string, offset: number) =>
  text.lastIndexOf('\n', offset - 1) + 1

export const lineEndAt = (text: string, offset: number) => {
  const end = text.indexOf('\n', offset)
  return end === -1 ? text.length : end
}

export const leadingSpaces = (line: string) => /^ */.exec(line)?.[0] ?? ''
