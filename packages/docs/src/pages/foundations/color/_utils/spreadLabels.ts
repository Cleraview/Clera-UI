export const spreadLabels = (positions: number[], gap = 13) => {
  const order = positions
    .map((y, index) => ({ y, index }))
    .sort((left, right) => left.y - right.y)
  for (let position = 1; position < order.length; position++)
    if (order[position].y - order[position - 1].y < gap)
      order[position].y = order[position - 1].y + gap
  const result = [...positions]
  for (const { y, index } of order) result[index] = y
  return result
}
