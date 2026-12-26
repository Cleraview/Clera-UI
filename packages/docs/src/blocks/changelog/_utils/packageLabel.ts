export const packageLabel = (name: string) => {
  const short = name.replace(/^@[^/]+\//, '')
  return short.length <= 2
    ? short.toUpperCase()
    : short.charAt(0).toUpperCase() + short.slice(1)
}
