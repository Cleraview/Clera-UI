export interface RelatedInput {
  title: string
  text?: string
}

const toRelatedInput = (value: unknown): RelatedInput | undefined => {
  if (typeof value === 'string') return { title: value }
  if (typeof value !== 'object' || value === null) return undefined
  const { title, text } = value as Record<string, unknown>
  if (typeof title !== 'string') return undefined
  return typeof text === 'string' ? { title, text } : { title }
}

export const readRelated = (value: unknown): RelatedInput[] =>
  Array.isArray(value)
    ? value
        .map(toRelatedInput)
        .filter((item): item is RelatedInput => Boolean(item))
    : []
