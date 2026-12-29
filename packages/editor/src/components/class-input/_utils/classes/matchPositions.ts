import { withoutDashes } from './compactName'
import { subsequencePositions } from './fuzzyMatch'

const range = (start: number, length: number) =>
  Array.from({ length }, (_value, index) => start + index)

const segmentStartsOf = (name: string) => [
  0,
  ...[...name].flatMap((character, index) =>
    character === '-' ? [index + 1] : []
  ),
]

const compactPositionsFrom = (
  name: string,
  compactBase: string,
  start: number
) => {
  const positions: number[] = []
  for (
    let nameIndex = start;
    nameIndex < name.length && positions.length < compactBase.length;
    nameIndex++
  ) {
    if (name[nameIndex] === '-') continue
    if (name[nameIndex] !== compactBase[positions.length]) return null
    positions.push(nameIndex)
  }
  return positions.length === compactBase.length ? positions : null
}

const compactPositions = (name: string, base: string) => {
  const compactBase = withoutDashes(base)
  for (const start of segmentStartsOf(name)) {
    const positions = compactPositionsFrom(name, compactBase, start)
    if (positions) return positions
  }
  return null
}

const containedPositions = (name: string, base: string) => {
  if (name.startsWith(base)) return range(0, base.length)
  const segmentIndex = name.indexOf(`-${base}`)
  if (segmentIndex >= 0) return range(segmentIndex + 1, base.length)
  const index = name.indexOf(base)
  return index >= 0 ? range(index, base.length) : null
}

export const matchPositions = (name: string, base: string) =>
  containedPositions(name, base) ??
  compactPositions(name, base) ??
  subsequencePositions(name, base) ??
  []

export const valuePositions = (
  variant: string,
  className: string,
  base: string
) => [
  ...range(0, variant.length),
  ...matchPositions(className, base).map(position => position + variant.length),
]
