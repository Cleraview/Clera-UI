export const formatDuration = (seconds: number) => {
  const safe = Number.isFinite(seconds) && seconds > 0 ? Math.floor(seconds) : 0
  const minutes = Math.floor(safe / 60)
  const rest = safe % 60
  return `${minutes}:${String(rest).padStart(2, '0')}`
}

export const waveformFrom = (seed: string, bars = 36) => {
  let hash = 0
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) | 0
  }
  return Array.from({ length: bars }, (_, i) => {
    hash = (hash * 1103515245 + 12345 + i) | 0
    return 0.25 + (Math.abs(hash) % 1000) / 1333
  })
}
