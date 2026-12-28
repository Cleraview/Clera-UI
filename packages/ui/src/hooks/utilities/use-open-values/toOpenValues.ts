export const toOpenValues = (
  value: string | string[] | undefined
): string[] | undefined => {
  if (value === undefined) return undefined
  if (Array.isArray(value)) return value
  return value === '' ? [] : [value]
}
