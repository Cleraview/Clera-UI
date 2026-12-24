import type { Release } from '@/utils/changelogData'

export const hasBreaking = (release: Release) =>
  release.entries.some(entry => entry.type === 'breaking')
