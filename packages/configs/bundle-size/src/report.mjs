import { TOTALS } from './entries.mjs'

const LIMITS_FILE = 'packages/configs/bundle-size/limits.json'
const COLORS = { red: '#da3633', yellow: '#9e6a03', green: '#238636' }
const COLUMNS = ['main', 'PR', 'Change', 'Limit']

const toKilobytes = bytes => `${(bytes / 1000).toFixed(1)} kB`

const colorOf = ({ status, difference }) => {
  if (status === 'error') return COLORS.red
  if (status === 'warning') return COLORS.yellow
  return difference < 0 ? COLORS.green : null
}

const inColor = (text, color) =>
  `$\`\\color{${color}}{\\textsf{${text.replaceAll('%', '\\%')}}}\`$`

const formatChange = row => {
  if (row.before === undefined) return 'new'
  if (Math.abs(row.difference) < 50) return '-'
  const arrow = row.difference > 0 ? '↑' : '↓'
  const text = `${arrow} ${toKilobytes(Math.abs(row.difference))} (${Math.abs(row.percent).toFixed(1)}%)`
  const color = colorOf(row)
  return color ? inColor(text, color) : text
}

const formatLimit = ({ after, limit }) => {
  if (limit === undefined) return '**missing**'
  return after > limit * 1000 ? `${limit} kB, **over**` : `${limit} kB`
}

const formatRow = row =>
  `| ${[
    `\`${row.name}\``,
    row.before === undefined ? '-' : toKilobytes(row.before),
    toKilobytes(row.after),
    formatChange(row),
    formatLimit(row),
  ].join(' | ')} |`

const formatTable = (title, rows) =>
  [
    `| ${[title, ...COLUMNS].join(' | ')} |`,
    `| :-- |${' --: |'.repeat(COLUMNS.length)}`,
    ...rows.map(formatRow),
  ].join('\n')

const nounFor = (rows, packages) => {
  const nouns = new Set(
    rows.map(row => packages.find(({ name }) => name === row.group)?.noun)
  )
  const [noun = 'total'] = nouns.size === 1 ? nouns : ['size']
  return rows.length === 1 ? noun : `${noun}s`
}

const countOf = (rows, packages) => `${rows.length} ${nounFor(rows, packages)}`

const errorLines = (rows, packages) => {
  const missing = rows.filter(row => row.limit === undefined)
  const over = rows.filter(
    row => row.limit !== undefined && row.status === 'error'
  )
  return [
    over.length > 0 &&
      `**${countOf(over, packages)} over the limit.** Do not merge. Make it smaller, or raise the limit in \`${LIMITS_FILE}\` in this PR.`,
    missing.length > 0 &&
      `**${countOf(missing, packages)} without a limit.** Do not merge. Run \`pnpm --filter @clera/bundle-size limits\` and commit the change.`,
  ].filter(Boolean)
}

const formatBanner = ({ rows, status }, packages) => {
  if (status === 'error')
    return ['[!CAUTION]', ...errorLines(rows, packages)].join('\n> ')
  if (status === 'success')
    return '[!TIP]\n> Bundle size is fine. Nothing grew noticeably.'
  const grown = rows.filter(row => row.status === 'warning')
  return `[!WARNING]\n> **${countOf(grown, packages)} grew noticeably.** Please check that this is expected. You can still merge.`
}

const formatFullList = ({ name, noun }, rows) => {
  const own = rows.filter(row => row.group === name)
  const title = noun[0].toUpperCase() + noun.slice(1)
  return [
    '<details>',
    `<summary>All ${noun}s in <code>${name}</code> (${own.length})</summary>`,
    '',
    formatTable(title, own),
    '',
    '</details>',
  ].join('\n')
}

export const formatReport = (comparison, packages) => {
  const { rows, changed, removed } = comparison
  const changedParts = changed.filter(row => row.group !== TOTALS)
  return [
    '## Bundle size',
    `> ${formatBanner(comparison, packages)}`,
    changedParts.length > 0 &&
      `### Changed\n\n${formatTable('Component', changedParts)}`,
    removed.length > 0 &&
      `Removed: ${removed.map(({ name }) => `\`${name}\``).join(', ')}`,
    `### Totals\n\n${formatTable(
      'Total',
      rows.filter(row => row.group === TOTALS)
    )}`,
    ...packages.map(item => formatFullList(item, rows)),
    '<sub>Minified and gzipped, without React and Next.js.</sub>',
  ]
    .filter(Boolean)
    .join('\n\n')
}
