const PLAIN_CHARACTER = /[A-Za-z0-9_\-:/.!@*]/
const HAS_NAME = /[A-Za-z0-9[(]/
const OPENERS: Record<string, string> = { '[': ']', '(': ')' }
const CLOSERS = new Set(Object.values(OPENERS))

const scanBrackets = (token: string): string | undefined => {
  const open: string[] = []
  for (const character of token) {
    if (character in OPENERS) {
      open.push(OPENERS[character])
      continue
    }
    if (CLOSERS.has(character)) {
      if (open.pop() !== character)
        return `"${token}" has a "${character}" without an opening pair`
      continue
    }
    if (open.length) continue
    if (character === ',')
      return `"${token}" uses a comma. Separate classes with spaces`
    if (!PLAIN_CHARACTER.test(character))
      return `"${token}" uses "${character}", which is not allowed in a class name`
  }
  const missing = open.pop()
  return missing ? `"${token}" is missing a closing ${missing}` : undefined
}

const checkShape = (token: string): string | undefined => {
  if (!HAS_NAME.test(token)) return `"${token}" is not a class name`
  if (token.endsWith(':')) return `"${token}" needs a class after the variant`
  if (token.startsWith(':') || token.includes('::'))
    return `"${token}" has an empty variant`
  if (token.includes('[]') || token.includes('()'))
    return `"${token}" has an empty arbitrary value`
  return undefined
}

export const checkClassToken = (token: string) =>
  scanBrackets(token) ?? checkShape(token)

export const checkClassName = (value: string): string[] =>
  value
    .split(/\s+/)
    .filter(Boolean)
    .map(checkClassToken)
    .filter((message): message is string => message !== undefined)
