export interface BubbleReactionUser {
  id?: string
  name: string
  avatar?: string
  time?: React.ReactNode
}

export interface BubbleReaction {
  id?: string
  emoji: React.ReactNode
  icon?: React.ReactNode
  count?: number
  selected?: boolean
  label?: string
  users?: BubbleReactionUser[]
}

export interface IndexedReaction {
  reaction: BubbleReaction
  index: number
}

const compact = new Intl.NumberFormat('en', {
  notation: 'compact',
  maximumFractionDigits: 1,
})

export const formatReactionCount = (count: number) => compact.format(count)

export const iconOf = (reaction: BubbleReaction) =>
  reaction.icon ?? reaction.emoji

export const countOf = (reaction: BubbleReaction) => reaction.count ?? 1

export const nameOf = (reaction: BubbleReaction) =>
  reaction.label ?? (typeof reaction.emoji === 'string' ? reaction.emoji : '')

export const reactionKey = (reaction: BubbleReaction, index: number) =>
  reaction.id ?? (nameOf(reaction) || String(index))

export const describeReaction = (reaction: BubbleReaction) => {
  const count = countOf(reaction)
  return (
    [nameOf(reaction), count > 1 ? String(count) : null]
      .filter(Boolean)
      .join(', ') || undefined
  )
}

export const defaultOthersLabel = (count: number) =>
  `and ${count} ${count === 1 ? 'other' : 'others'}`

const names = new Intl.ListFormat('en', { style: 'long', type: 'conjunction' })

export const whoReacted = (
  reaction: BubbleReaction,
  othersLabel: (count: number) => string,
  limit = 3
) => {
  const shown = (reaction.users ?? []).slice(0, limit).map(user => user.name)
  if (shown.length === 0) return null
  const others = countOf(reaction) - shown.length
  return others > 0
    ? `${shown.join(', ')} ${othersLabel(others)}`
    : names.format(shown)
}

export interface ToggleReactionOptions {
  onlyAdd?: boolean
  user?: BubbleReactionUser
  label?: string
}

const sameUser = (a: BubbleReactionUser, b: BubbleReactionUser) =>
  a.id !== undefined || b.id !== undefined ? a.id === b.id : a.name === b.name

export const toggleReaction = (
  reactions: BubbleReaction[],
  emoji: React.ReactNode,
  { onlyAdd = false, user, label }: ToggleReactionOptions = {}
): BubbleReaction[] => {
  const index = reactions.findIndex(reaction => reaction.emoji === emoji)
  if (index === -1) {
    if (typeof emoji !== 'string') return reactions
    return [
      ...reactions,
      {
        emoji,
        count: 1,
        selected: true,
        ...(label ? { label } : {}),
        ...(user ? { users: [user] } : {}),
      },
    ]
  }
  const found = reactions[index]
  if (found.selected && onlyAdd) return reactions
  const selected = !found.selected
  const count = countOf(found) + (selected ? 1 : -1)
  if (count <= 0) return reactions.filter((_, i) => i !== index)
  const others = user
    ? (found.users ?? []).filter(other => !sameUser(other, user))
    : found.users
  const users = user && selected ? [user, ...(others ?? [])] : others
  const next: BubbleReaction = {
    ...found,
    selected,
    count,
    ...(users !== undefined ? { users } : {}),
  }
  return reactions.map((reaction, i) => (i === index ? next : reaction))
}
