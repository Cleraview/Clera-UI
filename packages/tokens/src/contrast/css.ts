export type Theme = 'light' | 'dark'
export type ThemeTokens = Record<Theme, Record<string, string>>

const readBlock = (css: string, selector: RegExp) => {
  const match = selector.exec(css)
  if (!match) return {}
  const start = match.index + match[0].length
  const body = css.slice(start, css.indexOf('}', start))
  const tokens: Record<string, string> = {}
  for (const line of body.split(';')) {
    const colon = line.indexOf(':')
    if (colon === -1) continue
    const name = line.slice(0, colon).trim()
    if (name.startsWith('--')) tokens[name] = line.slice(colon + 1).trim()
  }
  return tokens
}

export const readThemeTokens = (css: string): ThemeTokens => {
  const light = readBlock(css, /:root\s*\{/)
  const dark = { ...light, ...readBlock(css, /\[data-theme=['"]dark['"]\]\s*\{/) }
  return { light, dark }
}
