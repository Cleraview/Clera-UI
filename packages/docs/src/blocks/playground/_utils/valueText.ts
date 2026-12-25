export const toJson = (value: unknown) =>
  value === undefined ? '' : JSON.stringify(value, null, 2)

export const toText = (value: unknown) =>
  value === undefined || value === null ? '' : String(value)
