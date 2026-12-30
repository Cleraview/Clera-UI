const SEVERITY = ['success', 'warning', 'error']

const percentOf = (difference, before) =>
  before ? (difference / before) * 100 : 0

const exceeds = (difference, percent, threshold) =>
  difference >= threshold.bytes && percent > threshold.percent

const statusOf = ({ before, after, limit, difference, percent }, warning) => {
  if (limit === undefined || after > limit * 1000) return 'error'
  if (before === undefined) return 'success'
  return exceeds(difference, percent, warning) ? 'warning' : 'success'
}

const sizeIn = (sizes, { group, name }) =>
  sizes.find(entry => entry.group === group && entry.name === name)?.size

const toRow = ({ entry, base, limits, warning }) => {
  const before = sizeIn(base, entry)
  const difference = before === undefined ? 0 : entry.size - before
  const row = {
    group: entry.group,
    name: entry.name,
    before,
    after: entry.size,
    limit: limits[entry.group]?.[entry.name],
    difference,
    percent: percentOf(difference, before),
  }
  return { ...row, status: statusOf(row, warning) }
}

const isWorthShowing = (row, shownChange) =>
  row.status !== 'success' ||
  row.before === undefined ||
  exceeds(Math.abs(row.difference), Math.abs(row.percent), shownChange)

const byImportance = (left, right) =>
  SEVERITY.indexOf(right.status) - SEVERITY.indexOf(left.status) ||
  right.difference - left.difference

export const compareSizes = ({ base, head, limits, warning, shownChange }) => {
  const rows = head.map(entry => toRow({ entry, base, limits, warning }))
  return {
    rows,
    changed: rows
      .filter(row => isWorthShowing(row, shownChange))
      .sort(byImportance),
    removed: base.filter(entry => sizeIn(head, entry) === undefined),
    status: SEVERITY.findLast(level => rows.some(row => row.status === level)),
  }
}
