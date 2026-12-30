import type { Path } from '@editor/utils/playground/playgroundFields'

export interface JsonKeyCursor {
  kind: 'key'
  path: Path
  start: number
  end: number
  typed: string
  isQuoted: boolean
}

export interface JsonValueCursor {
  kind: 'value'
  path: Path
  key?: string
  start: number
  end: number
}

export type JsonCursor = JsonKeyCursor | JsonValueCursor

interface ObjectFrame {
  type: 'object'
  key?: string
  expects: 'key' | 'colon' | 'value' | 'comma'
}

interface ArrayFrame {
  type: 'array'
  index: number
  expects: 'value' | 'comma'
}

type Frame = ObjectFrame | ArrayFrame

const BARE_WORD = /[\w$-]*$/

const stringEnd = (text: string, quote: number) => {
  let index = quote + 1
  while (index < text.length && text[index] !== '"' && text[index] !== '\n')
    index += text[index] === '\\' ? 2 : 1
  return Math.min(index, text.length)
}

const pathOf = (frames: Frame[]): Path =>
  frames
    .slice(0, -1)
    .map(frame => (frame.type === 'object' ? (frame.key ?? '') : frame.index))

const finishValue = (frame: Frame | undefined) => {
  if (frame?.expects === 'value') frame.expects = 'comma'
}

const readString = (frame: Frame | undefined, content: string) => {
  if (frame?.type === 'object' && frame.expects === 'key') {
    frame.key = content
    frame.expects = 'colon'
    return
  }
  finishValue(frame)
}

const step = (frames: Frame[], character: string) => {
  const top = frames[frames.length - 1]
  if (character === '{') frames.push({ type: 'object', expects: 'key' })
  else if (character === '[')
    frames.push({ type: 'array', index: 0, expects: 'value' })
  else if (character === '}' || character === ']') {
    frames.pop()
    finishValue(frames[frames.length - 1])
  } else if (character === ':' && top?.type === 'object') {
    if (top.expects === 'colon') top.expects = 'value'
  } else if (character === ',' && top?.type === 'object') {
    top.key = undefined
    top.expects = 'key'
  } else if (character === ',' && top?.type === 'array') {
    top.index += 1
    top.expects = 'value'
  } else if (!/\s/.test(character)) finishValue(top)
}

const cursorInString = (
  frames: Frame[],
  text: string,
  quote: number,
  close: number,
  offset: number
): JsonCursor | null => {
  const top = frames[frames.length - 1]
  const path = pathOf(frames)
  if (top?.type === 'object' && top.expects === 'key')
    return {
      kind: 'key',
      path,
      start: quote + 1,
      end: close,
      typed: text.slice(quote + 1, offset),
      isQuoted: true,
    }
  if (top?.expects !== 'value') return null
  return {
    kind: 'value',
    path,
    key: top.type === 'object' ? top.key : undefined,
    start: quote + 1,
    end: close,
  }
}

const cursorBetween = (
  frames: Frame[],
  text: string,
  offset: number
): JsonCursor | null => {
  const top = frames[frames.length - 1]
  if (top?.type !== 'object' || top.expects !== 'key') return null
  const typed = BARE_WORD.exec(text.slice(0, offset))?.[0] ?? ''
  const rest = /^[\w$-]*/.exec(text.slice(offset))?.[0] ?? ''
  return {
    kind: 'key',
    path: pathOf(frames),
    start: offset - typed.length,
    end: offset + rest.length,
    typed,
    isQuoted: false,
  }
}

const isBareKeyCharacter = (frames: Frame[], character: string) => {
  const top = frames[frames.length - 1]
  return (
    top?.type === 'object' && top.expects === 'key' && /[\w$-]/.test(character)
  )
}

export const jsonCursorAt = (
  text: string,
  offset: number
): JsonCursor | null => {
  const frames: Frame[] = []
  let index = 0
  while (index < offset) {
    const character = text[index]
    if (character === '"') {
      const close = stringEnd(text, index)
      if (offset <= close)
        return cursorInString(frames, text, index, close, offset)
      readString(frames[frames.length - 1], text.slice(index + 1, close))
      index = close + 1
      continue
    }
    if (!isBareKeyCharacter(frames, character)) step(frames, character)
    index += 1
  }
  return cursorBetween(frames, text, offset)
}
