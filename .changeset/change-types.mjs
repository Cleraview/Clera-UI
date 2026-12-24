export const TYPE_ORDER = [
  'breaking',
  'feature',
  'perf',
  'fix',
  'a11y',
  'style',
  'types',
  'deprecation',
  'dependencies',
]

export const TYPE_EMOJI = {
  breaking: '⚠️',
  feature: '🆕',
  perf: '⚡',
  fix: '🐞',
  a11y: '♿',
  style: '💄',
  types: '🤖',
  deprecation: '🗑',
  dependencies: '📦',
}

const LEADING_WORDS = [
  [/^accessib/i, 'a11y'],
  [/^(fix|fixes|fixed|correct|resolve|prevent|stop)\b/i, 'fix'],
  [/^(add|adds|added|new|introduce|support)\b/i, 'feature'],
  [/^(improve|speed up|reduce|optimi[sz]e)\b/i, 'perf'],
  [/^deprecate/i, 'deprecation'],
  [/^updated dependencies/i, 'dependencies'],
]

export const isChangeType = value => TYPE_ORDER.includes(value)

export const inferType = (summary, bump) => {
  if (bump === 'major') return 'breaking'
  const text = summary.trim().replace(/^[`*_[]+/, '')
  const match = LEADING_WORDS.find(([pattern]) => pattern.test(text))
  if (match) return match[1]
  return bump === 'minor' ? 'feature' : 'fix'
}

export const emojiOf = type => TYPE_EMOJI[type] ?? TYPE_EMOJI.fix

export const splitEmoji = text => {
  const trimmed = text.trimStart()
  const type = TYPE_ORDER.find(key =>
    trimmed.startsWith(TYPE_EMOJI[key].replace('\uFE0F', ''))
  )
  if (!type) return { text }
  const rest = trimmed
    .slice(TYPE_EMOJI[type].replace('\uFE0F', '').length)
    .replace(/^\uFE0F/, '')
    .trimStart()
  return { type, text: rest }
}

export const typeRank = type => {
  const index = TYPE_ORDER.indexOf(type)
  return index < 0 ? TYPE_ORDER.length : index
}
