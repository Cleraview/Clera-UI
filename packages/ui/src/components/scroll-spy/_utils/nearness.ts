export const nearness = (distance: number, reach: number) => {
  const closeness = Math.max(0, 1 - Math.abs(distance) / reach)
  return closeness * closeness
}
