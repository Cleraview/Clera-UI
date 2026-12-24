export const CHANGELOG_TABS = ['releases', 'upcoming'] as const

export type ChangelogTab = (typeof CHANGELOG_TABS)[number]

export const DEFAULT_TAB: ChangelogTab = 'releases'

export const toChangelogTab = (value?: string): ChangelogTab =>
  CHANGELOG_TABS.find(tab => tab === value) ?? DEFAULT_TAB
