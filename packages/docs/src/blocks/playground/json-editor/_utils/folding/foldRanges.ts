export interface FoldRange {
  id: string
  open: number
  close: number
  startLine: number
  endLine: number
}

const PAIRS: Record<string, string> = { '{': '}', '[': ']' }

interface OpenBracket {
  character: string
  offset: number
  line: number
}

const lineSignatures = (text: string) => {
  const seen = new Map<string, number>()
  return text.split('\n').map(line => {
    const trimmed = line.trim()
    const count = seen.get(trimmed) ?? 0
    seen.set(trimmed, count + 1)
    return `${trimmed}#${count}`
  })
}

export const findFoldRanges = (text: string): FoldRange[] => {
  const signatures = lineSignatures(text)
  const byLine = new Map<number, FoldRange>()
  const stack: OpenBracket[] = []
  let line = 1
  let inString = false
  let isEscaped = false

  for (let offset = 0; offset < text.length; offset++) {
    const character = text[offset]
    if (character === '\n') {
      line++
      inString = false
      continue
    }
    if (inString) {
      if (isEscaped) isEscaped = false
      else if (character === '\\') isEscaped = true
      else if (character === '"') inString = false
      continue
    }
    if (character === '"') {
      inString = true
      continue
    }
    if (character in PAIRS) {
      stack.push({ character, offset, line })
      continue
    }
    const opener = stack[stack.length - 1]
    if (!opener || PAIRS[opener.character] !== character) continue
    stack.pop()
    const existing = byLine.get(opener.line)
    if (line > opener.line && (!existing || existing.endLine < line))
      byLine.set(opener.line, {
        id: signatures[opener.line - 1],
        open: opener.offset,
        close: offset,
        startLine: opener.line,
        endLine: line,
      })
  }

  return [...byLine.values()].sort((left, right) => left.open - right.open)
}
