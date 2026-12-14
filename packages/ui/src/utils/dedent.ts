export const dedent = (text: string) => {
  if (!text) return text
  const lines = text.replace(/\t/g, '  ').split('\n')

  const indent = lines.reduce((min, line) => {
    if (line.trim().length === 0) return min
    const match = line.match(/^ */)
    return Math.min(min, match ? match[0].length : 0)
  }, Infinity)

  const stripped =
    indent === Infinity
      ? lines
      : lines.map(line => (line.length >= indent ? line.slice(indent) : ''))

  return stripped
    .join('\n')
    .replace(/^\s*\n/, '')
    .replace(/\s+$/, '')
}
