import { lineStartAt, type Selection, type TextEdit } from './textEdit'

const PAIRS: Record<string, string> = { '{': '}', '[': ']', '"': '"' }
const CLOSERS = new Set(['}', ']', '"'])
const CLOSE_BEFORE = /^($|[\s,:}\]])/
const WORD_BEFORE = /[\w\\]$/

const caretEdit = (
  from: number,
  to: number,
  insert: string,
  caret: number
) => ({
  from,
  to,
  insert,
  selection: { start: caret, end: caret },
})

const isInsideString = (text: string, offset: number) => {
  const before = text.slice(lineStartAt(text, offset), offset)
  const quoteCount = [...before].filter(
    (character, index) => character === '"' && before[index - 1] !== '\\'
  ).length
  return quoteCount % 2 === 1
}

const wrapSelection = (
  text: string,
  { start, end }: Selection,
  opener: string
): TextEdit => {
  const closer = PAIRS[opener]
  const inner = text.slice(start, end)
  return {
    from: start,
    to: end,
    insert: `${opener}${inner}${closer}`,
    selection: { start: start + 1, end: end + 1 },
  }
}

const stepOver = (text: string, caret: number, character: string) =>
  CLOSERS.has(character) && text[caret] === character
    ? caretEdit(caret, caret, '', caret + 1)
    : null

const canOpenQuote = (text: string, caret: number) =>
  !WORD_BEFORE.test(text.slice(0, caret)) && !isInsideString(text, caret)

const openPair = (text: string, caret: number, opener: string) => {
  if (!CLOSE_BEFORE.test(text.slice(caret))) return null
  if (opener === '"' && !canOpenQuote(text, caret)) return null
  if (opener !== '"' && isInsideString(text, caret)) return null
  return caretEdit(caret, caret, `${opener}${PAIRS[opener]}`, caret + 1)
}

export const typeCharacter = (
  text: string,
  selection: Selection,
  character: string
): TextEdit | null => {
  if (selection.start !== selection.end)
    return PAIRS[character] ? wrapSelection(text, selection, character) : null
  const caret = selection.start
  const isClosingQuote = character === '"' && isInsideString(text, caret)
  if (isClosingQuote || character !== '"') {
    const step = stepOver(text, caret, character)
    if (step) return step
  }
  return PAIRS[character] ? openPair(text, caret, character) : null
}

export const deleteEmptyPair = (
  text: string,
  { start, end }: Selection
): TextEdit | null => {
  if (start !== end || start === 0) return null
  const opener = text[start - 1]
  if (!PAIRS[opener] || text[start] !== PAIRS[opener]) return null
  return caretEdit(start - 1, start + 1, '', start - 1)
}
