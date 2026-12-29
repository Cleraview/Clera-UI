export interface FuzzyMatch {
  positions: number[]
  score: number
}

export const MIN_FUZZY_LENGTH = 3

const SEGMENT_STARTERS = new Set(['-', ':', '/', '('])
const SEGMENT_BONUS = 2
const NAME_START_BONUS = 3
const PREFIX_RUN_BONUS = 2
const RUN_BONUS = 3
const GAP_PENALTY = 0.5
const SCORE_PER_CHARACTER = 2

const isSegmentStart = (name: string, index: number) =>
  index === 0 || SEGMENT_STARTERS.has(name[index - 1])

const forwardEnd = (name: string, query: string) => {
  let queryIndex = 0
  for (let nameIndex = 0; nameIndex < name.length; nameIndex++) {
    if (name[nameIndex] !== query[queryIndex]) continue
    queryIndex++
    if (queryIndex === query.length) return nameIndex
  }
  return -1
}

const backwardStart = (name: string, query: string, end: number) => {
  let queryIndex = query.length - 1
  for (let nameIndex = end; nameIndex >= 0; nameIndex--) {
    if (name[nameIndex] !== query[queryIndex]) continue
    queryIndex--
    if (queryIndex < 0) return nameIndex
  }
  return 0
}

const forwardPositions = (name: string, query: string, start: number) => {
  const positions: number[] = []
  for (
    let nameIndex = start;
    nameIndex < name.length && positions.length < query.length;
    nameIndex++
  )
    if (name[nameIndex] === query[positions.length]) positions.push(nameIndex)
  return positions
}

const characterGain = (name: string, positions: number[], index: number) => {
  const position = positions[index]
  const segmentGain = isSegmentStart(name, position) ? SEGMENT_BONUS : 0
  const startGain = position === 0 ? NAME_START_BONUS : 0
  const runGain = positions[index - 1] === position - 1 ? RUN_BONUS : 0
  return 1 + segmentGain + startGain + runGain
}

const prefixRunLength = (positions: number[]) => {
  const breakIndex = positions.findIndex(
    (position, index) => position !== index
  )
  return breakIndex === -1 ? positions.length : breakIndex
}

const scoreOf = (name: string, positions: number[]) => {
  const gains = positions.reduce(
    (total, _position, index) => total + characterGain(name, positions, index),
    0
  )
  const prefixGain =
    Math.max(0, prefixRunLength(positions) - 1) * PREFIX_RUN_BONUS
  const span = positions[positions.length - 1] - positions[0] + 1
  return gains + prefixGain - (span - positions.length) * GAP_PENALTY
}

export const isSubsequence = (name: string, query: string) =>
  forwardEnd(name, query) !== -1

const alignmentsOf = (name: string, query: string) => {
  const end = forwardEnd(name, query)
  if (end === -1) return []
  return [
    forwardPositions(name, query, 0),
    forwardPositions(name, query, backwardStart(name, query, end)),
  ]
}

const bestAlignment = (name: string, query: string) =>
  alignmentsOf(name, query).reduce<FuzzyMatch | null>((best, positions) => {
    const score = scoreOf(name, positions)
    return best && best.score >= score ? best : { positions, score }
  }, null)

export const subsequencePositions = (name: string, query: string) =>
  bestAlignment(name, query)?.positions ?? null

export const fuzzyMatch = (name: string, query: string): FuzzyMatch | null => {
  const best = bestAlignment(name, query)
  if (!best) return null
  return best.score >= query.length * SCORE_PER_CHARACTER ? best : null
}
