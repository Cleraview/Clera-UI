export const introOf = source => {
  const lines = source.split('\n').map(line => line.trim())
  const heading = lines.findIndex(line => /^# /.test(line))
  if (heading < 0) return undefined
  const intro = lines
    .slice(heading + 1)
    .find(line => line && !line.startsWith('<') && !line.startsWith('#'))
  return intro?.replace(/[*_`]/g, '')
}
