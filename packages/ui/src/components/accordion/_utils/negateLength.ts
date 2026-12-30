export const negateLength = (length: string | undefined) =>
  length ? `calc(-1 * ${length})` : undefined
