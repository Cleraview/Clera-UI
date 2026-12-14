import { Prism, normalizeTokens } from 'prism-react-renderer'
import type { PrismGrammar, Token } from 'prism-react-renderer'

const LITERAL_PROPERTY = {
  'literal-property': {
    pattern:
      /((?:^|[,{])[ \t]*)(?!\s)[_$a-zA-Z\xA0-￿](?:(?!\s)[$\w\xA0-￿])*(?=\s*:)/m,
    lookbehind: true,
    alias: 'property',
  },
}

const SCRIPT_LANGUAGES = ['javascript', 'jsx', 'typescript', 'tsx']
const CLASS_LIKE = ['class-name', 'function-variable']

let grammars: Record<string, PrismGrammar> | undefined

const scriptGrammars = () => {
  if (grammars) return grammars
  const root: Record<string, PrismGrammar> = {}
  for (const language of SCRIPT_LANGUAGES) {
    if (!Prism.languages[language]) continue
    root[language] = Prism.languages.extend(language, {})
    Prism.languages.insertBefore(language, 'operator', LITERAL_PROPERTY, root)
  }
  grammars = root
  return root
}

const grammarFor = (language: string) =>
  scriptGrammars()[language] ?? Prism.languages[language]

const markClassNames = (lines: Token[][]) => {
  for (const line of lines) {
    for (const token of line) {
      if (
        /^[A-Z]/.test(token.content.trim()) &&
        token.types.some(type => CLASS_LIKE.includes(type)) &&
        !token.types.includes('maybe-class-name') &&
        !token.types.includes('known-class-name')
      ) {
        token.types = [...token.types, 'maybe-class-name']
      }
    }
  }
  return lines
}

export const tokenize = (code: string, language: string): Token[][] => {
  const grammar = grammarFor(language)
  if (!grammar) return normalizeTokens([code])

  const env = { code, grammar, language, tokens: [] as (string | Token)[] }
  Prism.hooks.run('before-tokenize', env)
  env.tokens = Prism.tokenize(env.code, env.grammar) as (string | Token)[]
  Prism.hooks.run('after-tokenize', env)

  return markClassNames(
    normalizeTokens(env.tokens as Parameters<typeof normalizeTokens>[0])
  )
}
