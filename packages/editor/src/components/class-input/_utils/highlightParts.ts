export interface HighlightPart {
  text: string
  isMatch: boolean
}

export const highlightParts = (
  text: string,
  matchedIndexes: readonly number[] = []
) => {
  const matched = new Set(matchedIndexes)
  const parts: HighlightPart[] = []
  ;[...text].forEach((character, index) => {
    const isMatch = matched.has(index)
    const last = parts[parts.length - 1]
    if (last?.isMatch === isMatch) last.text += character
    else parts.push({ text: character, isMatch })
  })
  return parts
}
