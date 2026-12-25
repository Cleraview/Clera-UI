import { formatDate } from '@/blocks/changelog/_utils/formatDate'
import { lastChange } from '@/blocks/changelog/_utils/lastChange'

export const describe = (
  change: NonNullable<ReturnType<typeof lastChange>>
) => {
  if (change.kind === 'upcoming')
    return `${change.count} unreleased ${change.count === 1 ? 'change' : 'changes'}`
  const { version, date } = change.release
  return date
    ? `Last changed in ${version} on ${formatDate(date)}`
    : `Last changed in ${version}`
}
