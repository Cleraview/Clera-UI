import type { PartMark } from '@/blocks/anatomy/types'

const CHARACTER_WIDTH = 8
const LABEL_GAP = 12

const labelWidth = (slot: string) => slot.length * CHARACTER_WIDTH + LABEL_GAP

const overlaps = (left: PartMark, right: PartMark) =>
  Math.abs(left.left - right.left) <
  (labelWidth(left.slot) + labelWidth(right.slot)) / 2

export const placeMarks = (marks: Omit<PartMark, 'row'>[]): PartMark[] =>
  [...marks]
    .sort((left, right) => left.left - right.left)
    .reduce<PartMark[]>((placed, mark) => {
      const candidate = { ...mark, row: 0 }
      const previous = placed.at(-1)
      const isCrowded = previous?.row === 0 && overlaps(previous, candidate)
      return [...placed, { ...candidate, row: isCrowded ? 1 : 0 }]
    }, [])
