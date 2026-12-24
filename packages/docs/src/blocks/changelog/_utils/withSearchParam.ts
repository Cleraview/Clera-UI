export const withSearchParam = (href: string, name: string, value: string) => {
  const [path, hash] = href.split('#')
  const joined = `${path}${path.includes('?') ? '&' : '?'}${encodeURIComponent(name)}=${encodeURIComponent(value)}`
  return hash ? `${joined}#${hash}` : joined
}
