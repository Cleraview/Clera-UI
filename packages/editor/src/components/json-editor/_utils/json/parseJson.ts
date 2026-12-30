import type { Path } from '@editor/utils/playground/playgroundFields'

export interface JsonPosition {
  line: number
  column: number
}

export interface JsonIssue extends JsonPosition {
  message: string
  path?: Path
}

export interface ParsedJson {
  value: unknown
  error?: JsonIssue
  positions: Map<string, JsonPosition>
}

const NUMBER = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?/
const WORD = /^[A-Za-z_$][\w$]*/
const LITERALS: Record<string, unknown> = {
  true: true,
  false: false,
  null: null,
}

class JsonSyntaxError extends Error {
  constructor(
    message: string,
    readonly offset: number
  ) {
    super(message)
  }
}

export const pathKey = (path: Path) => JSON.stringify(path)

const lineStartsOf = (text: string) => {
  const starts = [0]
  for (let index = 0; index < text.length; index++)
    if (text[index] === '\n') starts.push(index + 1)
  return starts
}

const createPositionAt = (text: string) => {
  const starts = lineStartsOf(text)
  return (offset: number): JsonPosition => {
    let line = 0
    while (line + 1 < starts.length && starts[line + 1] <= offset) line++
    return { line: line + 1, column: offset - starts[line] + 1 }
  }
}

const setOwn = (target: Record<string, unknown>, key: string, value: unknown) =>
  Object.defineProperty(target, key, {
    value,
    enumerable: true,
    writable: true,
    configurable: true,
  })

export const parseJson = (text: string): ParsedJson => {
  const positionAt = createPositionAt(text)
  const positions = new Map<string, JsonPosition>()
  let index = 0

  const fail = (message: string, offset = index): never => {
    throw new JsonSyntaxError(message, offset)
  }
  const isEnd = () => index >= text.length
  const skipSpace = () => {
    while (!isEnd() && /\s/.test(text[index])) index++
  }
  const found = () => (isEnd() ? 'the end of the text' : `"${text[index]}"`)

  const parseString = (): string => {
    const start = index
    index++
    while (!isEnd() && text[index] !== '"') {
      if (text[index] === '\n') fail('Missing closing quote', start)
      index += text[index] === '\\' ? 2 : 1
    }
    if (isEnd()) fail('Missing closing quote', start)
    index++
    try {
      return JSON.parse(text.slice(start, index)) as string
    } catch {
      return fail('Invalid escape in this string', start)
    }
  }

  const parseNumber = () => {
    const match = NUMBER.exec(text.slice(index))
    if (!match) return fail('Invalid number')
    index += match[0].length
    return Number(match[0])
  }

  const parseWord = () => {
    const word = WORD.exec(text.slice(index))?.[0]
    if (word && word in LITERALS) {
      index += word.length
      return LITERALS[word]
    }
    if (word)
      return fail(
        `Unknown value ${word}. Put text in double quotes, like "${word}"`
      )
    if (isEnd()) return fail('Expected a value but the text ended')
    return fail(`Unexpected ${found()}`)
  }

  const parseKey = () => {
    if (text[index] === '"') return parseString()
    if (text[index] === "'") return fail('Keys need double quotes')
    const word = WORD.exec(text.slice(index))?.[0]
    if (word)
      return fail(`Put the key ${word} in double quotes, like "${word}"`)
    return fail(`Expected a key in double quotes, found ${found()}`)
  }

  const parseObject = (path: Path) => {
    const result: Record<string, unknown> = {}
    index++
    skipSpace()
    if (text[index] === '}') {
      index++
      return result
    }
    for (;;) {
      skipSpace()
      if (text[index] === '}') fail('Remove the comma before }')
      const keyStart = index
      const key = parseKey()
      skipSpace()
      if (text[index] !== ':') fail(`Expected : after "${key}"`)
      index++
      if (Object.prototype.hasOwnProperty.call(result, key))
        fail(`"${key}" is set twice`, keyStart)
      const childPath = [...path, key]
      setOwn(result, key, parseValue(childPath))
      positions.set(pathKey(childPath), positionAt(keyStart))
      const valueEnd = index
      skipSpace()
      if (text[index] === ',') {
        index++
        continue
      }
      if (text[index] === '}') {
        index++
        return result
      }
      if (isEnd()) fail('Missing } to close the object', valueEnd)
      fail(`Missing comma after "${key}"`, valueEnd)
    }
  }

  const parseArray = (path: Path) => {
    const result: unknown[] = []
    index++
    skipSpace()
    if (text[index] === ']') {
      index++
      return result
    }
    for (;;) {
      skipSpace()
      if (text[index] === ']') fail('Remove the comma before ]')
      result.push(parseValue([...path, result.length]))
      const valueEnd = index
      skipSpace()
      if (text[index] === ',') {
        index++
        continue
      }
      if (text[index] === ']') {
        index++
        return result
      }
      if (isEnd()) fail('Missing ] to close the array', valueEnd)
      fail(`Missing comma after item ${result.length}`, valueEnd)
    }
  }

  function parseValue(path: Path): unknown {
    skipSpace()
    positions.set(pathKey(path), positionAt(Math.min(index, text.length)))
    const char = text[index]
    if (char === '{') return parseObject(path)
    if (char === '[') return parseArray(path)
    if (char === '"') return parseString()
    if (char === "'") return fail('Text needs double quotes')
    if (char === '-' || (char >= '0' && char <= '9')) return parseNumber()
    return parseWord()
  }

  try {
    skipSpace()
    if (isEnd())
      return {
        value: undefined,
        positions,
        error: { line: 1, column: 1, message: 'Enter a JSON value' },
      }
    const value = parseValue([])
    skipSpace()
    if (!isEnd()) fail(`Unexpected ${found()} after the end`)
    return { value, positions }
  } catch (error) {
    if (!(error instanceof JsonSyntaxError)) throw error
    return {
      value: undefined,
      positions,
      error: { ...positionAt(error.offset), message: error.message },
    }
  }
}

export const positionOf = (
  positions: Map<string, JsonPosition>,
  path: Path
): JsonPosition => {
  for (let depth = path.length; depth >= 0; depth--) {
    const position = positions.get(pathKey(path.slice(0, depth)))
    if (position) return position
  }
  return { line: 1, column: 1 }
}
