import type { Contributor } from '@/utils/changelogData'

export const contributorLabel = (contributor: Contributor) =>
  contributor.handle ? `@${contributor.handle}` : (contributor.name ?? '')
