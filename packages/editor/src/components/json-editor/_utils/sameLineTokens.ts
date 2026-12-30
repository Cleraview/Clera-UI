import type { MarkerToken } from './folding'

const sameTypes = (left: string[], right: string[]) =>
  left.length === right.length &&
  left.every((type, index) => type === right[index])

export const sameLineTokens = (left: MarkerToken[], right: MarkerToken[]) =>
  left === right ||
  (left.length === right.length &&
    left.every(
      (token, index) =>
        token.content === right[index].content &&
        sameTypes(token.types, right[index].types)
    ))

export const sameColumns = (left: number[], right: number[]) =>
  left === right ||
  (left.length === right.length &&
    left.every((column, index) => column === right[index]))
