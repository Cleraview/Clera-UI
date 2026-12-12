export interface BubbleReactionUser {
  id?: string
  name: string
  avatar?: string
  time?: React.ReactNode
}

export interface BubbleReaction {
  id?: string
  emoji: React.ReactNode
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
