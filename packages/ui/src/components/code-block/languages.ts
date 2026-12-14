const LANGUAGE_LABELS: Record<string, string> = {
  tsx: 'TSX',
  jsx: 'JSX',
  ts: 'TypeScript',
  typescript: 'TypeScript',
  js: 'JavaScript',
  javascript: 'JavaScript',
  json: 'JSON',
  css: 'CSS',
  html: 'HTML',
  markup: 'HTML',
  xml: 'XML',
  svg: 'SVG',
  bash: 'Shell',
  sh: 'Shell',
  shell: 'Shell',
  zsh: 'Shell',
  md: 'Markdown',
  markdown: 'Markdown',
  mdx: 'MDX',
  yaml: 'YAML',
  yml: 'YAML',
  graphql: 'GraphQL',
  sql: 'SQL',
  python: 'Python',
  py: 'Python',
  go: 'Go',
  text: 'Text',
  plaintext: 'Text',
}

const LANGUAGE_ALIASES: Record<string, string> = {
  ts: 'typescript',
  js: 'javascript',
  html: 'markup',
  svg: 'markup',
  md: 'markdown',
  yml: 'yaml',
  py: 'python',
}

export const languageLabel = (language: string) =>
  LANGUAGE_LABELS[language.toLowerCase()] ?? language.toUpperCase()

export const prismLanguage = (language: string) => {
  const key = language.toLowerCase()
  return LANGUAGE_ALIASES[key] ?? key
}
