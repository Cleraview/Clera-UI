export interface StringContext {
  key?: string
  start: number
  end: number
}

const readString = (text: string, start: number) => {
  let index = start + 1
  while (index < text.length && text[index] !== '"' && text[index] !== '\n')
    index += text[index] === '\\' ? 2 : 1
  return index
}

const keyBefore = (text: string, quoteStart: number) => {
  const before = text.slice(0, quoteStart)
  const match = /"((?:[^"\\]|\\.)*)"\s*:\s*$/.exec(before)
  return match
    ? { isValue: true, key: match[1] }
    : { isValue: /:\s*$/.test(before) }
}

export const stringValueAt = (
  text: string,
  offset: number
): StringContext | null => {
  let index = 0
  while (index < offset) {
    if (text[index] !== '"') {
      index++
      continue
    }
    const close = readString(text, index)
    if (offset > index && offset <= close) {
      const { isValue, key } = keyBefore(text, index)
      if (!isValue) return null
      return { key, start: index + 1, end: close }
    }
    index = close + 1
  }
  return null
}
