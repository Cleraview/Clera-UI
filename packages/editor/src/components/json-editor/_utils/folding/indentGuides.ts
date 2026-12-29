export const INDENT_SIZE = 2

export const indentGuideColumns = (line: string): number[] => {
  const indent = line.length - line.trimStart().length
  const levels = Math.floor(indent / INDENT_SIZE)
  return Array.from({ length: levels }, (_, level) => level * INDENT_SIZE)
}
