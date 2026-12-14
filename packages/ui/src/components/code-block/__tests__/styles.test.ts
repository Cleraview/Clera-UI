import { toneOf } from '../styles'
import { languageLabel, prismLanguage } from '../languages'

describe('toneOf', () => {
  it.each([
    [['keyword', 'module'], 'keyword'],
    [['string'], 'string'],
    [['imports', 'maybe-class-name'], 'component'],
    [['imports', 'punctuation'], 'punctuation'],
    [['function-variable', 'function', 'maybe-class-name'], 'component'],
    [['function', 'maybe-class-name'], 'function'],
    [['tag'], 'tag'],
    [['tag', 'class-name'], 'component'],
    [['tag', 'attr-name'], 'property'],
    [['tag', 'attr-value'], 'string'],
    [['tag', 'attr-value', 'punctuation', 'attr-equals'], 'punctuation'],
    [['tag', 'script', 'language-javascript'], 'property'],
    [
      [
        'tag',
        'script',
        'language-javascript',
        'script-punctuation',
        'punctuation',
      ],
      'punctuation',
    ],
    [['literal-property', 'property'], 'property'],
    [['boolean'], 'boolean'],
    [['number'], 'number'],
    [['comment'], 'comment'],
    [['operator'], 'punctuation'],
    [['plain'], 'plain'],
    [['imports'], 'plain'],
  ])('maps %j to %s', (types, tone) => {
    expect(toneOf(types)).toBe(tone)
  })
})

describe('languages', () => {
  it('names known languages and falls back to upper case', () => {
    expect(languageLabel('tsx')).toBe('TSX')
    expect(languageLabel('ts')).toBe('TypeScript')
    expect(languageLabel('bash')).toBe('Shell')
    expect(languageLabel('rust')).toBe('RUST')
  })

  it('resolves short names to Prism grammars', () => {
    expect(prismLanguage('ts')).toBe('typescript')
    expect(prismLanguage('html')).toBe('markup')
    expect(prismLanguage('TSX')).toBe('tsx')
  })
})
