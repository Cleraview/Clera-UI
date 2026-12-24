import {
  DEFAULT_TAB,
  toChangelogTab,
} from '@/blocks/changelog/_utils/changelogTabs'

describe('toChangelogTab', () => {
  it('accepts known tabs and falls back to the default', () => {
    expect(toChangelogTab('upcoming')).toBe('upcoming')
    expect(toChangelogTab('releases')).toBe('releases')
    expect(toChangelogTab('other')).toBe(DEFAULT_TAB)
    expect(toChangelogTab()).toBe(DEFAULT_TAB)
  })
})
