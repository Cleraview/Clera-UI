export const gridLine = (from: [number, number], to: [number, number]) => {
  const cells: [number, number][] = []
  let [x, y] = from
  const [tx, ty] = to
  const dx = Math.abs(tx - x)
  const dy = -Math.abs(ty - y)
  const sx = x < tx ? 1 : -1
  const sy = y < ty ? 1 : -1
  let error = dx + dy
  while (x !== tx || y !== ty) {
    const double = 2 * error
    if (double >= dy) {
      error += dy
      x += sx
    }
    if (double <= dx) {
      error += dx
      y += sy
    }
    cells.push([x, y])
  }
  return cells
}
