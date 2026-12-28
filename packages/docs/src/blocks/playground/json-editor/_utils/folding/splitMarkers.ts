export interface MarkerToken {
  types: string[]
  content: string
}

export type LinePiece =
  | { kind: 'text'; content: string; types: string[] }
  | { kind: 'marker'; content: string }

const markersWithin = (markers: number[], start: number, length: number) =>
  markers.filter(marker => marker >= start && marker < start + length)

const splitToken = (
  token: MarkerToken,
  start: number,
  markers: number[]
): LinePiece[] => {
  const pieces: LinePiece[] = []
  let cursor = 0
  markers.forEach(marker => {
    const cut = marker - start
    if (cut > cursor)
      pieces.push({
        kind: 'text',
        content: token.content.slice(cursor, cut),
        types: token.types,
      })
    pieces.push({ kind: 'marker', content: token.content[cut] })
    cursor = cut + 1
  })
  if (cursor < token.content.length)
    pieces.push({
      kind: 'text',
      content: token.content.slice(cursor),
      types: token.types,
    })
  return pieces
}

export const splitMarkers = (
  tokens: MarkerToken[],
  markerColumns: number[]
): LinePiece[] => {
  let column = 0
  return tokens.flatMap(token => {
    const start = column
    column += token.content.length
    return splitToken(
      token,
      start,
      markersWithin(markerColumns, start, token.content.length)
    )
  })
}
