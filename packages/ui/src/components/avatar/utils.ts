import { AVATAR_COLORS } from './styles'

export type AvatarColor = (typeof AVATAR_COLORS)[number]

export const getInitials = (name?: string) => {
  const words = (name ?? '').trim().split(/\s+/).filter(Boolean)
  if (words.length === 0) return ''
  const first = Array.from(words[0])[0] ?? ''
  const last =
    words.length > 1 ? (Array.from(words[words.length - 1])[0] ?? '') : ''
  return `${first}${last}`.toUpperCase()
}

export const colorFromName = (name?: string): AvatarColor => {
  if (!name) return 'gray'
  let hash = 0
  for (const char of name) hash = (hash * 31 + char.codePointAt(0)!) | 0
  const palette = AVATAR_COLORS.filter(color => color !== 'gray')
  return palette[Math.abs(hash) % palette.length]
}
