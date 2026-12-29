import type { CodeTokenTone } from '@ui/components/code-block/styles'

const TONES: [string, CodeTokenTone][] = [
  ['property', 'property'],
  ['string', 'string'],
  ['number', 'number'],
  ['boolean', 'boolean'],
  ['null', 'keyword'],
  ['punctuation', 'punctuation'],
  ['operator', 'punctuation'],
]

export const jsonTokenTone = (types: string[]): CodeTokenTone =>
  TONES.find(([type]) => types.includes(type))?.[1] ?? 'plain'
