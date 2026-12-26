export type Kind = 'k' | 'f' | 'v' | 's' | 'p'

export const KIND: Record<Kind, string> = {
  k: 'text-ds-code-keyword',
  f: 'text-ds-code-function',
  v: 'text-ds-default',
  s: 'text-ds-code-string',
  p: 'text-ds-code-punctuation',
}

export type Token = [Kind, string]

export interface HookCard {
  name: string
  lines: Token[][]
  from: string
  to: string
  bar?: boolean
}
