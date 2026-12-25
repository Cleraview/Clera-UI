export const sameValue = (left: unknown, right: unknown) =>
  JSON.stringify(left) === JSON.stringify(right)
