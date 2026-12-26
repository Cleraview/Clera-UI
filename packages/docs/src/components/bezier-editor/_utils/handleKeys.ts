export const HANDLE_STEP = 0.01
export const HANDLE_LARGE_STEP = 0.1

const DIRECTIONS: Record<string, { x: number; y: number }> = {
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
  ArrowUp: { x: 0, y: 1 },
  ArrowDown: { x: 0, y: -1 },
}

export const handleKeyDelta = (key: string, isLargeStep: boolean) => {
  const direction = DIRECTIONS[key]
  if (!direction) return null
  const step = isLargeStep ? HANDLE_LARGE_STEP : HANDLE_STEP
  return { x: direction.x * step, y: direction.y * step }
}
