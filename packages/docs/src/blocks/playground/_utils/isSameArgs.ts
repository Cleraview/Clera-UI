const serialize = (value: unknown) => {
  try {
    return JSON.stringify(value, (key, item) => {
      if (key === '_owner' || key === '_store') return undefined
      if (typeof item === 'function') return `function:${item.name}`
      return item
    })
  } catch {
    return null
  }
}

export const isSameArgs = (
  left: Record<string, unknown>,
  right: Record<string, unknown>
) => {
  if (left === right) return true
  const leftText = serialize(left)
  return leftText !== null && leftText === serialize(right)
}
