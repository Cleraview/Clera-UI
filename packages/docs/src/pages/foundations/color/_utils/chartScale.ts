export const ticks = (max: number, count: number) =>
  Array.from({ length: count + 1 }, (_, index) => (max / count) * index)

export const niceMax = (value: number, count = 4) => {
  if (value <= 0) return count
  const step = value / count
  const magnitude = 10 ** Math.floor(Math.log10(step))
  const nice =
    [1, 1.5, 2, 2.5, 4, 5, 10].find(factor => factor * magnitude >= step) ?? 10
  return nice * magnitude * count
}

export const formatTick = (value: number) =>
  value >= 1000 ? `${Math.round(value / 100) / 10}k` : `${Math.round(value)}`
