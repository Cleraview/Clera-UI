import { loadChangelog, type Changelog } from '@/utils/changelog/changelogData'

let pending: Promise<Changelog | null> | null = null

export const sharedChangelog = () => {
  pending ??= loadChangelog().catch(error => {
    pending = null
    throw error
  })
  return pending
}
