import { tokenize } from '../tokenize'
import { toneOf } from '../styles'

const toneOfText = (code: string, language: string, text: string) => {
  const token = tokenize(code, language)
    .flat()
    .find(item => item.content.trim() === text)
  return token ? toneOf(token.types) : undefined
}

describe('tokenize', () => {
  it('splits code into lines of tokens', () => {
    const lines = tokenize('const a = 1\n\nlet b', 'tsx')
    expect(lines).toHaveLength(3)
    expect(lines[1][0].empty).toBe(true)
  })

  it('colors object keys and interface fields as properties', () => {
    const code =
      'interface Props {\n  progress: number\n}\nconst a = { emoji: 1 }'
    expect(toneOfText(code, 'tsx', 'progress')).toBe('property')
    expect(toneOfText(code, 'tsx', 'emoji')).toBe('property')
  })

  it('colors capitalized function variables as components', () => {
    expect(toneOfText('const Example = () => null', 'tsx', 'Example')).toBe(
      'component'
    )
    expect(toneOfText('const handle = () => null', 'tsx', 'handle')).toBe(
      'function'
    )
  })

  it('leaves built in objects plain', () => {
    expect(toneOfText('Math.min(1, 2)', 'tsx', 'Math')).toBe('plain')
  })

  it('keeps JSX text plain', () => {
    const code = '<Bubble>Are we still on for 3?</Bubble>'
    expect(toneOfText(code, 'tsx', 'Are we still on for 3?')).toBe('plain')
  })

  it('lets template string interpolations keep their own colors', () => {
    const code = 'const label = `${count} items`'
    expect(toneOfText(code, 'tsx', 'count')).toBe('plain')
    expect(toneOfText(code, 'tsx', 'items')).toBe('string')
  })

  it('works for the other script languages', () => {
    expect(toneOfText('const a = { key: 1 }', 'javascript', 'key')).toBe(
      'property'
    )
    expect(toneOfText('const a = { key: 1 }', 'typescript', 'key')).toBe(
      'property'
    )
  })

  it('colors other Prism languages and returns plain text for unknown ones', () => {
    expect(toneOfText('{ "a": true }', 'json', 'true')).toBe('boolean')
    const plain = tokenize('pnpm add @clera/ui', 'bash')
    expect(plain).toHaveLength(1)
    expect(plain[0][0].types).toEqual(['plain'])
  })
})
