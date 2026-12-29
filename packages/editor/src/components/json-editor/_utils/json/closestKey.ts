const editDistance = (source: string, target: string) => {
  let previousRow = Array.from(
    { length: target.length + 1 },
    (_, index) => index
  )
  for (let row = 1; row <= source.length; row++) {
    const currentRow = [row]
    for (let column = 1; column <= target.length; column++) {
      const substitution = source[row - 1] === target[column - 1] ? 0 : 1
      currentRow[column] = Math.min(
        previousRow[column] + 1,
        currentRow[column - 1] + 1,
        previousRow[column - 1] + substitution
      )
    }
    previousRow = currentRow
  }
  return previousRow[target.length]
}

const allowedDistance = (key: string) =>
  key.length <= 3 ? 1 : Math.max(2, Math.floor(key.length / 3))

export const closestKey = (key: string, candidates: readonly string[]) => {
  const lowered = key.toLowerCase()
  const limit = allowedDistance(key)
  const ranked = candidates
    .map(candidate => ({
      candidate,
      distance: editDistance(lowered, candidate.toLowerCase()),
    }))
    .filter(entry => entry.distance <= limit)
    .sort((left, right) => left.distance - right.distance)
  return ranked[0]?.candidate
}
