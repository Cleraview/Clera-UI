import { statusFromTags, type DocStatus } from '@/utils/notices/status'

export const LANDING_STATUSES: readonly DocStatus[] = [
  'beta',
  'experimental',
  'deprecated',
]

export const landingStatus = (tags: readonly string[] | undefined) => {
  const status = statusFromTags(tags)
  return status && LANDING_STATUSES.includes(status) ? status : undefined
}
