export interface RelatedSentence {
  before: string
  label: string
  after: string
}

const LINK_PATTERN = /^([^{}]*)\{([^{}]+)\}([^{}]*)$/

export const splitRelatedSentence = (
  text: string
): RelatedSentence | undefined => {
  const match = LINK_PATTERN.exec(text)
  if (!match) return undefined
  const [, before, label, after] = match
  return { before, label, after }
}
