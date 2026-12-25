import type { Changelog } from '@clera/docs/utils/changelog/changelogData'
import changelog from '~/content/changelog.generated.json'

export type * from '@clera/docs/utils/changelog/changelogData'

export const initialChangelog = changelog as Changelog

export const loadChangelog = async () => initialChangelog
