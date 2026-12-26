import type { Contributor } from '@/utils/changelog/changelogData'

export const contributorLabel = (contributor: Contributor) =>
  contributor.handle ? `@${contributor.handle}` : (contributor.name ?? '')
