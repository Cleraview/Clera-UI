import type { Changelog } from '@clera/docs/utils/changelogData'
import changelog from '~/content/changelog.generated.json'

export type * from '@clera/docs/utils/changelogData'

export const initialChangelog = changelog as Changelog

export const loadChangelog = async () => initialChangelog
